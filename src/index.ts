// [Cadence Suggestion] Missing JSDoc for public API function
// Why: The exported function 'checkHealth' lacks documentation explaining its purpose, parameters, and return value, which can confuse consumers of the package and hampers IDE autocomplete and API discoverability.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
