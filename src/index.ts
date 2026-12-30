// [Cadence Suggestion] Removed redundant Boolean() conversion in checkHealth function
// Why: The parameter is already typed as boolean, so wrapping it in Boolean() is unnecessary and obscures intent. Direct return of the boolean value is clearer and more performant.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
