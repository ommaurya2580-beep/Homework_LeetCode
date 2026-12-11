// [Cadence Suggestion] Fix implicit 'any' parameter type and refine boolean check in checkHealth function
// Why: The function uses an implicit 'any' parameter which bypasses TypeScript type safety and strict mode rules, and uses a strict equality check against 'true' which fails for truthy values.
export function checkHealth(val: any) {
  const status = val === true;
  return status;
}