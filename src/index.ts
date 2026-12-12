// [Cadence Suggestion] Fix strict boolean equality in checkHealth to support standard truthy API responses and replace unsafe 'any' typing.
// Why: The function uses === true, which incorrectly rejects valid truthy status values like 'OK' or 1 returned by many health check endpoints. Additionally, the parameter type 'any' bypasses TypeScript's type safety. Changing to a standard truthy check and typing the parameter as unknown improves correctness and type safety.
export function checkHealth(val: any) {
  const status = val === true;
  return status;
}