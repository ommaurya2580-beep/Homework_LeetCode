// [Cadence Suggestion] Add missing JSDoc documentation to the exported checkHealth function.
// Why: The exported function checkHealth lacks JSDoc annotations, which reduces API discoverability and IDE support.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
