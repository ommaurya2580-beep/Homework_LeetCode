// [Cadence Suggestion] Remove redundant Boolean coercion in checkHealth
// Why: The function signature explicitly types the input as a boolean. Wrapping it in Boolean(val) is semantically redundant in TypeScript, masks potential type violations, and adds unnecessary function call overhead.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
