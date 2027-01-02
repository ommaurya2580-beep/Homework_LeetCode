// [Cadence Suggestion] Fix redundant Boolean wrapping for boolean parameter
// Why: The function parameter 'val' is already strictly typed as boolean. Wrapping it in the Boolean() constructor is entirely redundant and causes a slight performance overhead. Simplifying to a direct return improves code readability and efficiency.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
