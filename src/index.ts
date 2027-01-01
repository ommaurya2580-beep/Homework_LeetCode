// [Cadence Suggestion] The function 'checkHealth' is redundant as it simply returns the input boolean value wrapped in an unnecessary 'Boolean()' conversion.
// Why: The parameter 'val' is already typed as 'boolean'. Wrapping it in 'Boolean()' does not perform any meaningful validation or type coercion if the type system is respected. If the function's only purpose is to return the input, it adds no value. If it is intended for future extension or documentation, the redundant conversion should be removed for clarity and performance, or the function should be deprecated/removed if it serves no other purpose.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
