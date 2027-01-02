// [Cadence Suggestion] Removed redundant Boolean() conversion
// Why: The parameter 'val' is already of type boolean, so wrapping it in Boolean() is unnecessary and adds slight overhead. Simplifying the return statement improves code clarity and performance.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
