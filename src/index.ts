// [Cadence Suggestion] Redundant `Boolean(val)` coercion in `checkHealth` obscures the strict boolean contract and masks potential type bypasses.
// Why: The function signature guarantees a `boolean` input. Using `Boolean(val)` introduces unnecessary coercion logic that is semantically redundant for a typed boolean and fails to uphold strict type safety. If non-boolean truthy values are accidentally passed due to upstream type bypasses or mistakes, this function silently coerces them instead of failing loudly or returning the definitive state expected by a strict health check. Directly returning `val` is more explicit, performant, and aligned with the strict type contract.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
