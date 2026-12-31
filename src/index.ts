// [Cadence Suggestion] Remove redundant Boolean() wrapper in checkHealth function
// Why: The parameter 'val' is already typed as boolean, so wrapping it in Boolean() is unnecessary and reduces code clarity.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
