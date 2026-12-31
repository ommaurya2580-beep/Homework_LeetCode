// [Cadence Suggestion] Remove redundant Boolean() wrapper in checkHealth function
// Why: The function parameter 'val' is already explicitly typed as boolean, making the Boolean() conversion unnecessary. The function simply returns the input value as-is.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
