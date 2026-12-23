// [Cadence Suggestion] Redundant Boolean coercion in checkHealth
// Why: The function signature explicitly types the input as a boolean. Wrapping it in `Boolean(val)` is semantically redundant in a strict TypeScript environment, masks potential type violations from untyped callers, and fails to uphold the strict type contract by silently coercing rather than failing loudly or reflecting the actual type state. Directly returning the value is clearer, strictly type-safe, and avoids unnecessary function call overhead.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
