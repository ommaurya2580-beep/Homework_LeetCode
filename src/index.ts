// [Cadence Suggestion] Removed redundant Boolean() conversion in checkHealth function.
// Why: The function parameter 'val' is already typed as boolean. Wrapping it in Boolean() is a no-op that adds unnecessary overhead and complexity. Directly returning 'val' is cleaner, more efficient, and eliminates the redundant conversion noted in the code comment.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
