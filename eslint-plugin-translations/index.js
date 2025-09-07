/* eslint-disable no-restricted-syntax */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Get all translation keys from locale files
function getAllKeys(obj, prefix = '') {
  if (!obj || typeof obj !== 'object') {
    return [];
  }

  const keys = [];
  for (const [key, value] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (typeof value === 'object' && value !== null) {
      keys.push(...getAllKeys(value, fullKey));
    } else {
      keys.push(fullKey);
    }
  }
  return keys;
}

// Get all TypeScript/TSX files in the codebase
function getAllTsFiles(dir, files = []) {
  const items = fs.readdirSync(dir, { withFileTypes: true });

  for (const item of items) {
    const fullPath = path.join(dir, item.name);

    if (item.isDirectory()) {
      // Skip node_modules and other build directories
      if (!['node_modules', 'dist', 'build', '.git', '__generated__'].includes(item.name)) {
        getAllTsFiles(fullPath, files);
      }
    } else if (item.isFile() && /\.(ts|tsx)$/.test(item.name)) {
      // Skip type definition files and generated files
      if (!item.name.endsWith('.d.ts') && !item.name.includes('.test.') && !item.name.includes('.spec.')) {
        files.push(fullPath);
      }
    }
  }

  return files;
}

// Find all translation calls in a file with line numbers
function findTranslationCallsInFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const lines = content.split('\n');
    const usedKeys = [];

    // Updated regex to find t('key') and t('key', params) calls
    const tCallRegex = /t\s*\(\s*['"`]([^'"`]+)['"`]\s*(?:,[^)]*)?\)/g;

    for (let lineIndex = 0; lineIndex < lines.length; lineIndex++) {
      const line = lines[lineIndex];
      let match;

      // eslint-disable-next-line no-cond-assign
      while ((match = tCallRegex.exec(line)) !== null) {
        usedKeys.push({
          key: match[1],
          filename: filePath,
          line: lineIndex + 1,
          column: match.index + 1,
        });
      }
    }

    return usedKeys;
  } catch (error) {
    console.error(`Warning: Could not read file ${filePath}:`, error.message);
    return [];
  }
}

// Get all used translation keys from the entire codebase with location info
function getAllUsedKeysWithLocation() {
  const projectRoot = path.resolve(__dirname, '..');
  const srcDir = path.join(projectRoot, 'src');

  if (!fs.existsSync(srcDir)) {
    console.error('Warning: src directory not found');
    return [];
  }

  const tsFiles = getAllTsFiles(srcDir);
  const allUsedKeys = [];

  for (const file of tsFiles) {
    const usedKeys = findTranslationCallsInFile(file);
    allUsedKeys.push(...usedKeys);
  }

  return allUsedKeys;
}

// Load locale files
function loadLocaleFiles() {
  const projectRoot = path.resolve(__dirname, '..');
  const localesDir = path.join(projectRoot, 'src', 'locales');

  if (!fs.existsSync(localesDir)) {
    console.error('Warning: locales directory not found');
    return new Set();
  }

  const localeFiles = fs.readdirSync(localesDir).filter(file => file.endsWith('.json'));
  const allKeys = new Set();

  for (const file of localeFiles) {
    try {
      const filePath = path.join(localesDir, file);
      const content = fs.readFileSync(filePath, 'utf8');
      const localeData = JSON.parse(content);
      const keys = getAllKeys(localeData);
      keys.forEach(key => allKeys.add(key));
    } catch (error) {
      console.error(`Warning: Could not parse locale file ${file}:`, error.message);
    }
  }

  return allKeys;
}

// Global state to track if analysis has been done
let analysisDone = false;
let missingKeys = [];
let unusedKeys = [];

// Perform the analysis once
function performAnalysis() {
  if (analysisDone) {
    return;
  }

  const usedKeysWithLocation = getAllUsedKeysWithLocation();
  const allKeys = loadLocaleFiles();

  // Create a set of used keys for quick lookup
  const usedKeysSet = new Set(usedKeysWithLocation.map(item => item.key));

  // Find missing keys (used but not in JSON files)
  missingKeys = usedKeysWithLocation.filter(item => !allKeys.has(item.key));

  // Find unused keys (in JSON files but not used anywhere)
  unusedKeys = Array.from(allKeys).filter(key => !usedKeysSet.has(key));

  analysisDone = true;
}

export default {
  meta: {
    name: 'eslint-plugin-translations',
    version: '1.0.0',
  },
  rules: {
    'missing-keys': {
      meta: {
        type: 'problem',
        docs: {
          description: 'Check for missing translation keys',
        },
      },
      create(context) {
        // Skip generated files and type files
        const filename = context.getFilename();
        if (filename.includes('__generated__')
          || filename.endsWith('.d.ts')
          || filename.includes('.test.')
          || filename.includes('.spec.')) {
          return {};
        }

        performAnalysis();

        return {
          CallExpression(node) {
            if (node.callee.type === 'Identifier' && node.callee.name === 't') {
              if (node.arguments.length > 0 && node.arguments[0].type === 'Literal') {
                const key = node.arguments[0].value;
                if (typeof key === 'string') {
                  // Find if this key is missing
                  const missingKey = missingKeys.find(item =>
                    item.key === key
                    && item.filename === filename
                    && item.line === node.loc.start.line,
                  );

                  if (missingKey) {
                    context.report({
                      node,
                      message: `Translation key "${key}" is not defined in any locale file`,
                    });
                  }
                }
              }
            }
          },
        };
      },
    },
    'unused-keys': {
      meta: {
        type: 'problem',
        docs: {
          description: 'Check for unused translation keys',
        },
      },
      create(context) {
        // Skip generated files and type files
        const filename = context.getFilename();
        if (filename.includes('__generated__')
          || filename.endsWith('.d.ts')
          || filename.includes('.test.')
          || filename.includes('.spec.')) {
          return {};
        }

        performAnalysis();

        // Only report unused keys once, on the first file processed
        if (unusedKeys.length > 0) {
          context.report({
            loc: { line: 1, column: 1 },
            message: `Unused translation keys: ${unusedKeys.join(', ')}`,
          });
          // Clear the unused keys so they're only reported once
          unusedKeys.length = 0;
        }

        return {};
      },
    },
  },
};
