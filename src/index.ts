// [Cadence Suggestion] Redundant Boolean coercion in checkHealth
// Why: The function signature types `val` as `boolean`, making `Boolean(val)` redundant and introducing unnecessary overhead.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
