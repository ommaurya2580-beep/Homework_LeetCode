// [Cadence Suggestion] Missing JSDoc documentation for exported function `checkHealth`.
// Why: The function `checkHealth` is exported but lacks JSDoc, which is required for maintainability and IDE tooltip support in TypeScript/JavaScript repositories.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
