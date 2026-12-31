// [Cadence Suggestion] Redundant Boolean conversion in checkHealth
// Why: The function checkHealth takes a boolean and returns Boolean(val), which is redundant since the input is already a boolean type.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
