// [Cadence Suggestion] Missing parameter type validation in checkHealth function
// Why: The checkHealth function parameter 'val' is typed as boolean but not validated at runtime. If a non-boolean value (e.g., string, number) is passed via JavaScript or dynamic contexts, Boolean(val) silently coerces it, masking bugs.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
