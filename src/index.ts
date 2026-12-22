// [Cadence Suggestion] Missing JSDoc documentation for exported function checkHealth
// Why: The function checkHealth is part of the public API but lacks JSDoc comments explaining its purpose, parameters, and return value, which reduces discoverability and maintainability.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
