// [Cadence Suggestion] Remove redundant Boolean() wrapper on boolean parameter in checkHealth function
// Why: The parameter 'val' is already explicitly typed as boolean, making the Boolean() wrapper redundant. Returning 'val' directly improves code clarity and eliminates unnecessary function overhead.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
