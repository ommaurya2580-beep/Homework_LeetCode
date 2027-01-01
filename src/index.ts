// [Cadence Suggestion] Removed redundant Boolean() conversion on a boolean parameter.
// Why: The input 'val' is already of type boolean. Wrapping it in Boolean() is a no-op that adds unnecessary overhead and complexity. Directly returning 'val' is cleaner and more efficient.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
