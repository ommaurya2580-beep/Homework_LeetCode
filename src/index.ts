// [Cadence Suggestion] Replace unsafe 'any' type annotation with strict 'boolean' to enforce type safety and prevent runtime logic errors.
// Why: Using 'any' disables TypeScript compiler checks, allowing invalid inputs (e.g., strings, numbers, objects) to be passed. While the current logic 'val === true' is safe against type coercion, it is semantically misleading and fragile. If the logic changes to '!!val' or similar, 'any' would introduce subtle bugs. Strict typing ensures only boolean values are accepted at compile time.
export function checkHealth(val: any) {
  const status = val === true;
  return status;
}