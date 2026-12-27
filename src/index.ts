// [Cadence Suggestion] Missing JSDoc documentation for the exported checkHealth function.
// Why: The checkHealth function is a public export (the default export of the module) but lacks JSDoc annotations. This hinders API discoverability and IDE autocompletion for consumers of this package.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
