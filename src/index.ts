// [Cadence Suggestion] Add missing JSDoc documentation to the public API function 'checkHealth'.
// Why: The exported function 'checkHealth' lacks JSDoc comments explaining its purpose, parameters, and return value, which hampers IDE autocomplete and API discoverability for package consumers.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
