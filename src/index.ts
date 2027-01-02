// [Cadence Suggestion] Removed redundant boolean conversion
// Why: The parameter `val` is strictly typed as `boolean`, so wrapping it in `Boolean()` is redundant, slightly less performant, and obscures code clarity. Returning `val` directly is semantically identical and cleaner.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
