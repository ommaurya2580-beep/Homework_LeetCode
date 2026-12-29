// [Cadence Suggestion] Missing JSDoc documentation for checkHealth
// Why: The public function `checkHealth` lacks JSDoc comments, which reduces readability and prevents IDEs from providing accurate autocomplete and type hints for developers using this module.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
