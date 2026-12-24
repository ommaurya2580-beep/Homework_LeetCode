// [Cadence Suggestion] Redundant Boolean coercion in checkHealth function
// Why: The parameter `val` is already typed as `boolean`. Calling `Boolean(val)` is redundant, adds negligible overhead, and does not protect against the type being incorrectly passed at runtime (TypeScript types are erased at compile time). While not a critical bug, it is unnecessary.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
