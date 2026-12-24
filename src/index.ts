// [Cadence Suggestion] Remove redundant Boolean coercion
// Why: The parameter `val` is already typed as `boolean`. Calling `Boolean(val)` is redundant since TypeScript types are erased at runtime and the value is already a boolean.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
