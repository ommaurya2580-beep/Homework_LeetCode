// [Cadence Suggestion] Missing JSDoc documentation for exported function `checkHealth`.
// Why: The function is exported and part of the public API, but lacks JSDoc comments. This reduces IDE tooltip support for consumers and hinders maintainability by failing to document parameters and return values clearly.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
