// [Cadence Suggestion] Missing JSDoc documentation for exported function checkHealth
// Why: The function checkHealth is exported but lacks JSDoc, which hinders maintainability and IDE tooltip support.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
