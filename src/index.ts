// [Cadence Suggestion] Missing JSDoc for exported `checkHealth` function
// Why: The exported function `checkHealth` lacks JSDoc annotations, which limits API discoverability and IDE support. Adding documentation clarifies its purpose and expected behavior, especially regarding edge cases.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
