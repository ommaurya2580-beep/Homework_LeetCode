// [Cadence Suggestion] Add missing JSDoc documentation to the exported `checkHealth` function.
// Why: The `checkHealth` function is part of the public API and lacks documentation to describe its behavior, parameters, and return value, which violates best practices for maintainable code.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
