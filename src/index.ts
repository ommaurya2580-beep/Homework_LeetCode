// [Cadence Suggestion] Remove redundant Boolean coercion in checkHealth
// Why: The function receives a boolean and passes it directly to the Boolean constructor, which is entirely redundant since the parameter is already of type boolean.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
