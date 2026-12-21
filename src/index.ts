// [Cadence Suggestion] Fix Boolean conversion redundancy and expand input type safety
// Why: The function unnecessarily uses Boolean() on a parameter that is already typed as boolean. Furthermore, type safety can be improved by accepting any type to allow runtime falsy/truthy coercion safely.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
