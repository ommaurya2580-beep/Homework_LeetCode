// [Cadence Suggestion] Redundant Boolean() conversion in checkHealth function
// Why: The function accepts a boolean parameter and returns Boolean(val), which is redundant since val is already typed as boolean. This adds unnecessary overhead and obscures intent.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
