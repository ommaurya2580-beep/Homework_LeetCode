// [Cadence Suggestion] Redundant Boolean conversion in checkHealth
// Why: The function parameter is already typed as boolean, so wrapping it in Boolean() is unnecessary and obscures the intent that the value is already a boolean.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
