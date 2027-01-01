// [Cadence Suggestion] Fixed redundant Boolean() conversion in checkHealth
// Why: The parameter is already typed as boolean, making the Boolean() wrapper unnecessary and violating the suggestion to remove it.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
