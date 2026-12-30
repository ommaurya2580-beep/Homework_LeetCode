// [Cadence Suggestion] Fix return type annotation inconsistency
// Why: The function checkHealth is annotated to return a boolean, but it returns Boolean(val), which evaluates to a boolean but may cause issues if val is a non-boolean non-primitive type. While type assertions are valid, cleaner and more direct checks without redundant conversion can lead to readability improvements.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
