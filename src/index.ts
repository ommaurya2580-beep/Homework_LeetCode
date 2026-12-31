// [Cadence Suggestion] Remove redundant Boolean() wrapper on already typed boolean parameter.
// Why: The parameter 'val' is explicitly typed as boolean, making the Boolean() wrapper completely redundant and unnecessary.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
