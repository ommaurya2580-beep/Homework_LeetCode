// [Cadence Suggestion] Remove redundant Boolean() wrapper on a boolean parameter
// Why: The parameter 'val' is already typed as boolean, making the Boolean() wrapper redundant. Returning 'val' directly improves performance by avoiding unnecessary function call overhead and enhances code clarity.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
