// [Cadence Suggestion] Redundant function and unnecessary Boolean() conversion
// Why: The function checkHealth simply returns the boolean value passed to it, but wraps it in Boolean(val). This is redundant because the parameter is already typed as boolean. Additionally, if the sole purpose is to return the input, the function itself is redundant and could be replaced by the input variable directly in the caller, or the Boolean() wrapper should be removed if the function must exist.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
