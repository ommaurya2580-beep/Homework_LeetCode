// [Cadence Suggestion] Remove redundant Boolean conversion on boolean parameter in checkHealth
// Why: The function checkHealth takes a boolean parameter and explicitly passes it to the Boolean() constructor, which is unnecessary and creates redundant overhead since the input type is already boolean.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
