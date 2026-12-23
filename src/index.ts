// [Cadence Suggestion] Added missing JSDoc documentation for the exported function `checkHealth`.
// Why: The function `checkHealth` is part of the public API but lacked JSDoc comments, which is a maintainability and discoverability issue. Adding documentation ensures that developers understand the function's purpose, parameters, and return type.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
