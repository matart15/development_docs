import "https://deno.land/std@0.224.0/dotenv/load.ts";

import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.7";

// ENV
const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_KEY = Deno.env.get("SUPABASE_KEY")!;
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// Fetch all enums and their values for public schema
async function getEnumTypes() {
  const { data, error } = await supabase.rpc("enum_types", {});
  if (error) {
    console.error(`ERROR: Failed to fetch enum_types RPC for public schema`);
    throw error;
  }
  const enums: Record<string, string[]> = {};
  for (const row of data) {
    const key = row.enum_name.toLowerCase();
    if (!enums[key]) {
      enums[key] = [];
    }
    enums[key].push(row.enum_value);
  }
  return enums;
}

// Get all table names for public schema
async function getTableNames() {
  const { data, error } = await supabase.rpc("list_tables", {
    schema_name: "public",
  });
  if (error) {
    throw error;
  }
  return data.map((row: { table_name: string }) => row.table_name);
}

// Get columns for a table in public schema
async function getTableColumns(table: string) {
  const { data, error } = await supabase.rpc("get_table_details", {
    target_table: table,
    schema_name: "public",
  });
  if (error) {
    console.error(
      `ERROR: Failed to fetch get_table_details RPC for`,
      table,
      "in public schema",
    );
    throw error;
  }
  return data;
}

// Get all user-callable functions for public schema (excluding trigger functions)
async function getFunctions() {
  const { data, error } = await supabase.rpc("list_user_functions", {
    schema_name: "public",
  });
  if (error) {
    throw error;
  }
  return data.map((row: { function_name: string }) => row.function_name);
}

// Get function details (parameters and return type)
async function getFunctionDetails(functionName: string) {
  const { data, error } = await supabase.rpc("get_function_details", {
    function_name: functionName,
    schema_name: "public",
  });
  if (error) {
    console.error(
      `ERROR: Failed to fetch get_function_details RPC for`,
      functionName,
      "in public schema",
    );
    throw error;
  }
  return data;
}

// Get function return type information
async function getFunctionReturnType(functionName: string) {
  const { data, error } = await supabase.rpc("get_function_return_type", {
    function_name: functionName,
    schema_name: "public",
  });
  if (error) {
    console.error(
      `ERROR: Failed to fetch get_function_return_type RPC for`,
      functionName,
      "in public schema",
    );
    throw error;
  }
  return data[0]; // Return first result
}

// Shared utility functions
function toCamelCase(str: string) {
  return str.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
}

function upperFirst(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function getExportName(
  { table, mode }: { table: string; mode: "row" | "insert" | "update" },
) {
  let base = toCamelCase(table);
  base = base.replace(/^[a-z]/, (c) => c.toLowerCase());
  let suffix = "";
  if (mode === "row") {
    suffix = "RowSchema";
  }
  if (mode === "insert") {
    suffix = "InsertSchema";
  }
  if (mode === "update") {
    suffix = "UpdateSchema";
  }
  return `${base}${upperFirst(suffix)}`;
}

function genFunctionZodObject(
  { params, mode }: {
    params: {
      parameter_name: string;
      data_type: string;
      parameter_mode: string;
      udt_name: string;
    }[];
    mode: "input" | "output";
  },
) {
  if (!params || params.length === 0) {
    return mode === "input" ? "z.object({})" : "z.any()";
  }

  // Filter out parameters with null names and sort
  const validParams = params.filter((param) => param.parameter_name != null);
  const sortedParams = [...validParams].sort((a, b) =>
    (a.parameter_name || "").localeCompare(b.parameter_name || "")
  );

  if (sortedParams.length === 0) {
    return mode === "input" ? "z.object({})" : "z.any()";
  }

  return `z.object({\n${
    sortedParams
      .map((param) => {
        const zodType = pgTypeToZod(param.data_type, param.udt_name, {}, []);
        // Function parameters don't have nullable information in information_schema.parameters
        // so we'll treat them as non-nullable by default
        return `  ${param.parameter_name}: ${zodType},`;
      })
      .join("\n")
  }\n})`;
}

function generateOutputSchema({
  returnTypeInfo,
  outputParams,
}: {
  returnTypeInfo: {
    return_type: string;
    return_type_info: string;
    type_category: string;
    is_array: boolean;
    is_table_function: boolean;
  };
  outputParams?: {
    parameter_name: string;
    data_type: string;
    parameter_mode: string;
    udt_name: string;
  }[];
}) {
  if (!returnTypeInfo) {
    return "z.any() // unknown return type - no returnTypeInfo provided";
  }

  const { type_category, is_array, return_type, is_table_function } =
    returnTypeInfo;

  // Include debug info in comments
  const debugInfo =
    `type_category: ${type_category}, return_type: ${return_type}, is_array: ${is_array}, is_table_function: ${is_table_function}`;

  // Handle table functions (RETURNS TABLE) using output parameters
  if (type_category === "table" && outputParams && outputParams.length > 0) {
    const sortedParams = [...outputParams].sort((a, b) =>
      (a.parameter_name || "").localeCompare(b.parameter_name || "")
    );

    const fields = sortedParams
      .map((param) => {
        const zodType = pgTypeToZod(param.data_type, param.udt_name, {}, []);
        return `      ${param.parameter_name}: ${zodType},`;
      })
      .join("\n");

    return `z.array(z.object({\n${fields}\n    })) // table function with ${outputParams.length} output params`;
  }

  switch (type_category) {
    case "void":
      return "z.void()";
    case "table":
      return `z.array(z.any()) // ${debugInfo} - table function with unknown structure`;
    case "json":
      return `z.any() // ${debugInfo} - complex JSON structure`;
    case "array":
      return `z.array(z.any()) // ${debugInfo} - array with unknown element type`;
    case "number":
      return is_array
        ? `z.array(z.number()) // ${debugInfo}`
        : `z.number() // ${debugInfo}`;
    case "boolean":
      return is_array
        ? `z.array(z.boolean()) // ${debugInfo}`
        : `z.boolean() // ${debugInfo}`;
    case "string":
      return is_array
        ? `z.array(z.string()) // ${debugInfo}`
        : `z.string() // ${debugInfo}`;
    case "datetime":
    case "date":
      return is_array
        ? `z.array(z.string()) // ${debugInfo} - ISO date strings`
        : `z.string() // ${debugInfo} - ISO date string`;
    case "custom":
      return `z.any() // ${debugInfo} - custom PostgreSQL type`;
    default:
      return `z.any() // ${debugInfo} - unhandled type`;
  }
}

// Zod type mapping
function pgTypeToZod(
  type: string,
  udtName: string | undefined,
  enumTypes: Record<string, string[]>,
  enumSchemas: { name: string; code: string }[],
) {
  const normalizedUdt = (udtName || "").toLowerCase();
  if (enumTypes[normalizedUdt]) {
    const schemaName = `${toCamelCase(normalizedUdt)}Schema`;
    if (!enumSchemas.find((e) => e.name === schemaName)) {
      enumSchemas.push({
        name: schemaName,
        code: `export const ${schemaName} = z.union([${
          enumTypes[normalizedUdt].map((v: string) => `z.literal('${v}')`).join(
            ", ",
          )
        }]);`,
      });
    }
    return schemaName;
  }
  switch (type) {
    case "integer":
    case "bigint":
    case "smallint":
    case "numeric":
    case "real":
    case "double precision":
      return "z.number()";
    case "boolean":
      return "z.boolean()";
    case "json":
    case "jsonb":
      return "jsonSchema";
    case "timestamp with time zone":
    case "timestamp without time zone":
    case "date":
    case "time without time zone":
    case "text":
    case "uuid":
    case "character varying":
    case "character":
      return "z.string()";
    case "ARRAY":
      // Handle specific array types based on udt_name
      if (udtName) {
        const arrayType = udtName.replace(/^_/, ""); // Remove leading underscore

        // Check if the array element type is an enum we know about
        if (enumTypes[arrayType]) {
          const enumName = toCamelCase(arrayType);
          const schemaName = `${enumName}Schema`;
          return `z.array(${schemaName})`;
        }

        // Handle basic types
        switch (arrayType) {
          case "text":
            return "z.array(z.string())";
          case "time":
            return "z.array(z.string()) // time array";
          default:
            return `z.array(z.any()) // ${arrayType} array`;
        }
      }
      return "z.array(z.any())";
    case "tsvector":
      return "z.any() // tsvector - full text search vector";
    default:
      return "z.any()";
  }
}

function genZodObject({
  cols,
  mode,
  enumTypes,
  enumSchemas,
}: {
  cols: {
    column_name: string;
    data_type: string;
    is_nullable: string;
    column_default: string | null;
    udt_name: string;
    is_identity: string;
  }[];
  mode: "row" | "insert" | "update";
  enumTypes: Record<string, string[]>;
  enumSchemas: { name: string; code: string }[];
}) {
  const sortedCols = [...cols].sort((a, b) =>
    a.column_name.localeCompare(b.column_name)
  );
  return `z.object({\n${
    sortedCols
      .map((col) => {
        const zodType = pgTypeToZod(
          col.data_type,
          col.udt_name,
          enumTypes,
          enumSchemas,
        );
        let modifiers = "";

        if (mode === "update") {
          // All fields optional in update
          modifiers += ".optional()";
        } else if (mode === "insert") {
          if (
            col.is_nullable === "YES" ||
            col.is_identity === "YES" ||
            col.column_default !== null
          ) {
            modifiers += ".optional()";
          }
        }
        if (col.is_nullable === "YES") {
          modifiers += ".nullable()";
        }
        // Handle comments properly - move them to the end if they exist
        const hasComment = zodType.includes(" // ");
        if (hasComment) {
          const [typePart, commentPart] = zodType.split(" // ");
          return `  ${col.column_name}: ${typePart}${modifiers}, // ${commentPart}`;
        }
        return `  ${col.column_name}: ${zodType}${modifiers},`;
      })
      .join("\n")
  }\n})`;
}

// List of functions that should be skipped (basejump functions + dev functions)
const SKIP_FUNCTIONS = [
  // BASEJUMP_FUNCTIONS
  "get_account_id",
  "current_user_account_role",
  "update_account_user_role",
  "get_accounts",
  "get_account",
  "get_account_by_slug",
  "get_personal_account",
  "create_account",
  "update_account",
  "get_account_members",
  "remove_account_member",
  "get_account_invitations",
  "accept_invitation",
  "lookup_invitation",
  "create_invitation",
  "delete_invitation",
  "get_account_billing_status",
  "service_role_upsert_customer_subscription",

  // DEV_FUNCTIONS (schema introspection functions)
  "enum_types",
  "get_table_details",
  "list_tables",
  "get_function_details",
  "list_user_functions",
  "get_function_return_type",
];

// Generate schema for public schema
async function generateSchema() {
  const enumTypes = await getEnumTypes();
  const enumSchemas: { name: string; code: string }[] = [];
  const tableNames = await getTableNames();
  tableNames.sort();
  const functionNames = await getFunctions();
  functionNames.sort();
  const allExports: { name: string; code: string }[] = [];

  // Generate table schemas
  for (const table of tableNames) {
    for (const mode of ["row", "insert", "update"] as const) {
      const exportName = getExportName({ table, mode });
      allExports.push({
        name: exportName,
        code: `export const ${exportName} = ${
          genZodObject({
            cols: await getTableColumns(table),
            mode,
            enumTypes,
            enumSchemas,
          })
        };\n`,
      });
    }
  }

  // Generate function schemas object
  const functionSchemas: { [key: string]: { input: string; output: string } } =
    {};

  for (const functionName of functionNames) {
    // Skip basejump functions when generating public schema
    if (SKIP_FUNCTIONS.includes(functionName)) {
      continue;
    }

    const functionDetails = await getFunctionDetails(functionName);
    const returnTypeInfo = await getFunctionReturnType(functionName);

    // Generate input schema
    const inputParams = functionDetails.filter((
      param: { parameter_mode: string },
    ) => param.parameter_mode === "IN");
    const inputSchema = genFunctionZodObject({
      params: inputParams,
      mode: "input",
    });

    // Generate output schema using return type information and output parameters
    const outputParams = functionDetails.filter((
      param: { parameter_mode: string },
    ) => param.parameter_mode === "OUT" || param.parameter_mode === "INOUT");
    const outputSchema = generateOutputSchema({ returnTypeInfo, outputParams });

    functionSchemas[functionName] = {
      input: inputSchema,
      output: outputSchema,
    };
  }

  // Write to file
  const path = await import("https://deno.land/std@0.224.0/path/mod.ts");

  const outputPath = path.join(
    Deno.cwd(),
    "supabase",
    "functions",
    "_shared",
    "schema.ts",
  );

  let content =
    `// This file is auto-generated by supabase/generate-zod-schema.ts. Do not edit manually.\n\n`;
  content += `import { z } from "zod";\n`;
  content += `export const jsonSchema = z.any();\n\n`;

  // Print enums first, sorted
  enumSchemas.sort((a, b) => a.name.localeCompare(b.name));
  for (const e of enumSchemas) {
    content += `${e.code}\n`;
  }

  // Sort table exports by entity, then by type
  const sortOrder = ["Insert", "Row", "Update"];
  allExports.sort((a, b) => {
    const aEntity = a.name.replace(/(Row|Insert|Update)Schema$/, "");
    const bEntity = b.name.replace(/(Row|Insert|Update)Schema$/, "");

    if (aEntity !== bEntity) {
      return aEntity.localeCompare(bEntity);
    }

    const aType = a.name.includes("Insert")
      ? "Insert"
      : a.name.includes("Row")
      ? "Row"
      : "Update";
    const bType = b.name.includes("Insert")
      ? "Insert"
      : b.name.includes("Row")
      ? "Row"
      : "Update";
    return sortOrder.indexOf(aType) - sortOrder.indexOf(bType);
  });

  // Print table schemas
  for (const exp of allExports) {
    content += exp.code;
  }

  // Add dbFunctions object
  if (Object.keys(functionSchemas).length > 0) {
    content += "\n// Database Functions\n";
    content += "export const dbFunctions = {\n";

    const sortedFunctionNames = Object.keys(functionSchemas).sort();
    for (const functionName of sortedFunctionNames) {
      const schemas = functionSchemas[functionName];
      content += `  ${functionName}: {\n`;
      content += `    input: ${schemas.input},\n`;

      // Split output schema and comment for proper formatting
      const outputParts = schemas.output.split(" // ");
      if (outputParts.length > 1) {
        content += `    // ${outputParts[1]}\n`;
        content += `    output: ${outputParts[0]},\n`;
      } else {
        content += `    output: ${schemas.output},\n`;
      }

      content += `  },\n`;
    }

    content += "} as const;\n";
  }

  await Deno.writeTextFile(outputPath, content);
}

// Main execution
try {
  // Generate public schema (excluding basejump functions)
  await generateSchema();
} catch (error) {
  console.error("❌ Error generating schema:", error);
  Deno.exit(1);
}
