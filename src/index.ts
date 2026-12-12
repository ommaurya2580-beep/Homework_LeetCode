// [Cadence Suggestion] checkHealth uses === true, breaking standard truthy API responses (e.g., 'OK', 1) and uses unsafe 'any' typing.
// Why: Using strict boolean equality for health checks is incorrect because many services return truthy non-boolean values to indicate success. Additionally, using 'any' bypasses TypeScript type safety.
export function checkHealth(val: any) {
  const status = val === true;
  return status;
}