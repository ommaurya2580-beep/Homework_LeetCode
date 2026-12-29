// [Cadence Suggestion] Inefficient boolean coercion in checkHealth function
// Why: The function uses Boolean(val) to convert the parameter, which is redundant when the parameter is already guaranteed to be a boolean type. This is an unnecessary operation that adds code complexity without providing any value. Additionally, the function doesn't provide any real value since it simply returns its boolean input.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
