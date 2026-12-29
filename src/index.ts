// [Cadence Suggestion] Type mismatch in checkHealth function causing potential runtime errors.
// Why: The checkHealth function expects a boolean argument, but its return value uses Boolean(val), which coerces any truthy/falsy value to a boolean. This can silently accept non-boolean inputs, breaking type safety. For example, checkHealth(1) would return true, even though 1 is not a boolean, which may lead to unexpected behavior in type-safe environments.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
