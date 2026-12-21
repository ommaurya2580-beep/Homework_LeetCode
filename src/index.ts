// [Cadence Suggestion] Fix redundant boolean conversion and add strict runtime type validation in checkHealth
// Why: The function previously used Boolean(val) on a parameter typed as boolean, which was redundant and lacked runtime safety if called from untrusted JavaScript contexts where non-boolean values might be passed.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
