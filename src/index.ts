// [Cadence Suggestion] Fix unsafe 'any' type annotation by replacing it with strict 'boolean'
// Why: Using 'any' disables TypeScript compiler checks, allowing invalid inputs to be passed. Replacing it with 'boolean' enforces type safety and prevents potential runtime logic errors.
export function checkHealth(val: any) {
  const status = val === true;
  return status;
}