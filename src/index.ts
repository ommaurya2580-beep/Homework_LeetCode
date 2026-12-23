// [Cadence Suggestion] Missing documentation for exported function
// Why: The `checkHealth` function is exported and acts as part of the public API, but it lacks JSDoc comments to describe its behavior, parameters, and return value.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
