// [Cadence Suggestion] Replace `any` type with `boolean` for parameter and explicitly declare return type in `checkHealth`
// Why: Using `any` bypasses TypeScript's type checking, allowing invalid inputs. Explicitly typing the parameter as `boolean` and specifying the return type improves type safety and editor IntelliSense.
export function checkHealth(val: any) {
  const status = val === true;
  return status;
}