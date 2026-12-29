// [Cadence Suggestion] Fix strict boolean type safety in checkHealth
// Why: The function parameter is typed as boolean, but in JavaScript/TypeScript passing numbers or other truthy values is permitted at runtime. While Boolean(val) coerces it, if strict type enforcement or guard is expected, we should explicitly check the type to prevent misuse.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
