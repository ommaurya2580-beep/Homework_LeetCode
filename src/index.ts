// [Cadence Suggestion] Missing JSDoc documentation for public API function checkHealth
// Why: The function `checkHealth` is exported, making it part of the public API. It lacks JSDoc comments describing its purpose, parameters (`val`), and return value, which violates standard documentation practices and reduces discoverability for consumers of this module.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
