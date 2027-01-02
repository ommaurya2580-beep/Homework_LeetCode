// [Cadence Suggestion] Removed redundant Boolean() call
// Why: The parameter `val` is already of type `boolean`. Calling `Boolean(val)` on a value that is already a boolean is redundant, introduces unnecessary work (even if negligible), and hurts readability. The function should simply return `val`.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
