// [Cadence Suggestion] Remove unnecessary Boolean() call in checkHealth
// Why: val is already of type boolean, so Boolean(val) is a no-op and adds noise/allocations.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
