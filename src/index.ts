// [Cadence Suggestion] Fix missing parameter type safety and implicit return type in checkHealth function
// Why: The function parameter uses `any` which lacks type safety. Using an explicit `boolean` type and return type improves code reliability, prevents unintended inputs, and enhances maintainability.
export function checkHealth(val: any) {
  const status = val === true;
  return status;
}