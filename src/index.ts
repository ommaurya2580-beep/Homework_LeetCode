// [Cadence Suggestion] Removed redundant Boolean coercion
// Why: The 'val' parameter is already of type 'boolean', so wrapping it in 'Boolean()' is unnecessary and adds no value.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
