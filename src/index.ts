// [Cadence Suggestion] Add JSDoc documentation to the checkHealth function
// Why: The exported function lacks JSDoc annotations, which hurts API discoverability and IDE support.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
