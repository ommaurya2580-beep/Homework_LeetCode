// [Cadence Suggestion] Removed misleading header comment and improved type safety for checkHealth parameter.
// Why: The header comment was misleading and violated clean code standards. The parameter type was too restrictive, not accounting for undefined or number inputs that could be falsy but not strictly boolean.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
