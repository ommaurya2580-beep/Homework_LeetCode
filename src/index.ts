// [Cadence Suggestion] Remove redundant Boolean() wrapper on boolean parameter
// Why: The parameter 'val' is already strictly typed as boolean, making the Boolean() wrapper completely redundant. Returning 'val' directly improves performance and code clarity.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
