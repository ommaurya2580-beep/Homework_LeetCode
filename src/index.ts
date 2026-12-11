// [Cadence Suggestion] Fix implicit any type and overly restrictive boolean check in checkHealth function
// Why: The function uses an implicit 'any' parameter which bypasses TypeScript type safety, and uses a strict equality check against 'true' which fails for truthy values or boolean objects if expected.
export function checkHealth(val: any) {
  const status = val === true;
  return status;
}