// [Cadence Suggestion] Redundant Boolean() call on a boolean-typed parameter
// Why: The parameter `val` is already of type `boolean`. Wrapping it in `Boolean()` is unnecessary and adds no value, as `Boolean` is an identity function for boolean inputs. This reduces code clarity and performance marginally.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
