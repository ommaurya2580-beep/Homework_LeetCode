// [Cadence Suggestion] Use strict equality and proper type checking for health status instead of implicit `any`.
// Why: The function `checkHealth` accepts an `any` type parameter, which disables TypeScript's type safety. Additionally, checking `val === true` is overly restrictive if a truthy object or standard boolean representation is expected, or alternatively, it should explicitly type the input as `boolean` to prevent logic bugs.
export function checkHealth(val: any) {
  const status = val === true;
  return status;
}