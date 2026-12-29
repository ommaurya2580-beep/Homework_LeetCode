// [Cadence Suggestion] Missing JSDoc documentation for public helper function
// Why: The `checkHealth` function lacks proper documentation, reducing code readability and maintainability. Adding a concise JSDoc comment clarifies its purpose and usage for developers and tools.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
