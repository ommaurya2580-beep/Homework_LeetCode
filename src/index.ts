// [Cadence Suggestion] Identified redundant Boolean coercion in checkHealth function
// Why: The parameter 'val' is already typed as boolean, making the Boolean(val) coercion unnecessary and potentially confusing to future maintainers.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
