// [Cadence Suggestion] Misleading header comment suggests AI-based fixes are required despite a clear, fixable type-safety issue.
// Why: The header uses a comment as a fake directive and includes config hints, which violates clean code standards. Also, checkHealth's parameter should be typed as boolean | undefined or number to avoid trusting unchecked boolean inputs that could be falsy but not strictly boolean.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
