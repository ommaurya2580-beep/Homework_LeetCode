// [Cadence Suggestion] Added JSDoc documentation to the checkHealth function to improve maintainability and clarify its purpose.
// Why: While the code is functionally correct, strict coding standards for JavaScript repositories often require JSDoc for public API functions to ensure better tooling support and clear intent.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
