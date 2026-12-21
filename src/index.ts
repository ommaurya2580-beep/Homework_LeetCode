// [Cadence Suggestion] Simplify the Boolean() cast in checkHealth for improved performance and clarity.
// Why: The current code wraps a boolean-typed parameter in `Boolean()`, which is redundant in TypeScript-compiled JavaScript and adds unnecessary overhead. Directly returning the parameter preserves type safety and is cleaner.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
