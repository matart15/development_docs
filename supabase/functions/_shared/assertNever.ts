export const assertNever = (x: never): never => {
  // Try to get a more meaningful representation of the value
  let valueStr: string;
  try {
    if (typeof x === 'object' && x !== null) {
      // For objects, try to show the type or key properties
      if ('actionType' in x) {
        valueStr = `actionType: "${(x as Record<string, unknown>).actionType}"`;
      } else if ('action' in x) {
        valueStr = `action: "${(x as Record<string, unknown>).action}"`;
      } else {
        valueStr = JSON.stringify(x);
      }
    } else {
      valueStr = String(x);
    }
  } catch {
    valueStr = String(x);
  }

  throw new Error(`${valueStr} is unexpected value. Should have been never.`);
};
