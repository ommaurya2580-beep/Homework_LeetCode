// [Cadence Suggestion] Fix redundant Boolean conversion in checkHealth
// Why: The parameter 'val' is already explicitly typed as boolean, making the Boolean() wrapper redundant. Returning 'val' directly improves code clarity and eliminates unnecessary function overhead.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
