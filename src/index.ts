// [Cadence Suggestion] Add JSDoc documentation for public API function checkHealth
// Why: The function `checkHealth` is exported but lacks JSDoc comments describing its purpose, parameters, and return value, violating standard documentation practices for public APIs.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
