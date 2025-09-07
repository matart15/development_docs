/* eslint-disable no-console */
export const debugLog = (...msg: unknown[]) => {
  // Disabled debug logs now that the issue is resolved
  console.log('🔍 DEBUG:', ...msg);
};

export const sendErrorMessage = (...msg: unknown[]) => {
  console.error('❌ ERROR:', ...msg);
};

export const sendLogMessage = (...msg: unknown[]) => {
  console.log('📝 LOG:', ...msg);
};
