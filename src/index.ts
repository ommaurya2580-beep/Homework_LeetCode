// [Cadence Suggestion] Removed redundant Boolean coercion in checkHealth function.
// Why: The parameter `val` is already typed as `boolean`, making the `Boolean(val)` call redundant and introducing unnecessary overhead.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
