// [Cadence Suggestion] Missing JSDoc documentation for exported function `checkHealth`
// Why: The `checkHealth` function is exported as part of the public API but lacks JSDoc to describe its purpose, parameters, and return value, which hinders maintainability and discoverability.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
