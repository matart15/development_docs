import antfu from '@antfu/eslint-config';
import boundaries from 'eslint-plugin-boundaries';
import jsonc from 'eslint-plugin-jsonc';
import simpleImportSort from 'eslint-plugin-simple-import-sort';

import translations from './eslint-plugin-translations/index.js';

export default antfu(
  {
    formatters: {
      css: true,
    },
    ignores: [
      'migrations/**/*',
      'src/components/ui',
      'next-env.d.ts',
      'src/hooks',
      'src/router.ts',
      'supabase/**/*',
      'generate-zod-schema.ts',
    ],

    isInEditor: false,
    lessOpinionated: true,

    react: true,

    stylistic: {
      semi: true,
    },

    typescript: true,
  },
  // JSON-specific configuration for locale files
  {
    files: ['**/*.json'],
    plugins: {
      jsonc,
    },
    rules: {
      'jsonc/no-dupe-keys': 'error',
    },
  },
  {
    // ...
    settings: {
      'better-tailwindcss': {
        // tailwindcss 4: the path to the entry file of the css based tailwind config (eg: `src/global.css`)
        entryPoint: 'src/global.css',
        // tailwindcss 3: the path to the tailwind config file (eg: `tailwind.config.js`)
        tailwindConfig: 'tailwind.config.js',
      },
    },
  },
  {
    plugins: {
      'simple-import-sort': simpleImportSort,
      'translations': translations,
    },
    rules: {
      'simple-import-sort/exports': 'error',
      'simple-import-sort/imports': 'error',
      'translations/missing-keys': 'error',
      'translations/unused-keys': 'error',
      'no-restricted-syntax': [
        'error',
        {
          selector: 'FunctionDeclaration[params.length>1]',
          message: 'Function declarations should use a single object parameter instead of multiple parameters. Use: function myFunc({ a, b }: { a: string, b: string })',
        },
        {
          selector: 'ArrowFunctionExpression[params.length>1]:not(CallExpression[callee.property.name=/^(map|filter|reduce|forEach|sort|find|findIndex|some|every|flatMap)$/] > ArrowFunctionExpression):not(CallExpression[callee.object.name="Array"][callee.property.name="from"] > ArrowFunctionExpression)',
          message: 'Arrow functions should use a single object parameter instead of multiple parameters. Use: const myFunc = ({ a, b }: { a: string, b: string }) => {}',
        },
        {
          selector: 'FunctionExpression[params.length>1]',
          message: 'Function expressions should use a single object parameter instead of multiple parameters. Use: const myFunc = function({ a, b }: { a: string, b: string }) {}',
        },
      ],
    },
  },
  {
    plugins: {
      boundaries,
    },
    rules: {
      'boundaries/element-types': ['error', {
        default: 'disallow',
        rules: [
          {
            from: 'page-index',
            allow: ['page-ui', 'page-container', 'page-hooks', 'lib-searchParams', 'shared-hooks', 'container_allowed'],
          },
          {
            from: 'page-ui',
            allow: ['shared-components', 'shared-hooks', 'page-ui'],
          },
          {
            from: 'page-hooks',
            allow: ['shared-hooks', 'page-hooks', 'shared-components'],
          },
          {
            from: 'page-container',
            allow: ['page-ui', 'page-hooks', 'shared-hooks', 'page-container', 'container_allowed'],
            disallow: ['shared-components'],
          },
          {
            from: 'shared-components',
            allow: ['shared-components', 'shared-hooks'],
          },
          {
            from: 'shared-hooks',
            allow: ['shared-hooks'],
          },
        ],
      }],
    },
    settings: {
      'boundaries/elements': [
        { type: 'page-index', pattern: 'src/pages/**/index.tsx', mode: 'full' },
        { type: 'page-ui', pattern: 'src/pages/**/_components/ui/**/*', mode: 'full' },
        { type: 'page-hooks', pattern: 'src/pages/**/_components/hooks/**/*', mode: 'full' },
        { type: 'page-container', pattern: 'src/pages/**/_components/container/**/*', mode: 'full' },
        { type: 'container_allowed', pattern: 'src/components/container_allowed/**/*', mode: 'full' },
        { type: 'shared-components', pattern: 'src/components/**/*', mode: 'full' },
        { type: 'shared-hooks', pattern: 'src/hooks/**/*', mode: 'full' },
        { type: 'lib-searchParams', pattern: 'src/lib/useAllSearchParams.ts' },
      ],
      'import/resolver': {
        typescript: {
          alwaysTryTypes: true,
          project: './tsconfig.json',
        },
        node: {
          extensions: ['.js', '.jsx', '.ts', '.tsx'],
          moduleDirectory: ['node_modules', 'src/'],
          alias: {
            '@': './src',
          },
        },
      },
    },
  },
  {
    rules: {
      'import/order': 'off',
      'node/prefer-global/process': 'off',
      'react/prefer-destructuring-assignment': 'off',
      'sort-imports': 'off',
      'perfectionist/sort-imports': 'off',
      'style/brace-style': ['error', '1tbs'],
      'test/padding-around-all': 'error',
      'test/prefer-lowercase-title': 'off',
      'ts/consistent-type-definitions': ['error', 'type'],
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'react-router-dom',
              importNames: ['redirect', 'useNavigate', 'Link'],
              message: 'Please use @/router instead.',
            },
          ],
        },
      ],
    },
  },
  // Custom rule to enforce URL params and search query imports only in index.tsx
  {
    files: ['src/pages/**/_components/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: '@/router',
              importNames: ['useParams', 'useSearchParams'],
              message: 'URL params and search queries should only be handled in pages/**/index.tsx files (Step 1 of form implementation rule).',
            },
            {
              name: '@/hooks/useAllSearchParams',
              message: 'Search params should only be handled in pages/**/index.tsx files (Step 1 of form implementation rule).',
            },
          ],
        },
      ],
    },
  },
);
