// [Cadence Suggestion] Missing parameter type safety and implicit return type in checkHealth function
// Why: The function parameter uses `any` which allows any type to be passed, providing no type safety. The comparison `val === true` should be explicitly typed as a boolean parameter to prevent accidental non-boolean inputs. Additionally, the return type is implicit and should be explicit for better documentation and maintainability.
export function checkHealth(val: any) {
  const status = val === true;
  return status;
}