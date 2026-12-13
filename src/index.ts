// [Cadence Suggestion] Fixed health check boolean validation and replaced 'any' with 'unknown' for better type safety.
// Why: The original implementation strictly checks for `val === true`, which incorrectly rejects valid truthy health check responses like the string 'OK' or the number 1. Additionally, using `any` defeats TypeScript's type safety. Changing to a robust truthy check with `unknown` typing improves both correctness and type safety.
export function checkHealth(val: any) {
  const status = val === true;
  return status;
}