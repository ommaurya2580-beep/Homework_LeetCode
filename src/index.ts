// [Cadence Suggestion] The function `checkHealth` uses the `any` type for its parameter, bypassing TypeScript type safety, and lacks an explicit return type. Additionally, the implementation using `val === true` is fragile and does not handle edge cases like string 'true' or numeric 1, which might be expected in a health check utility. Replacing `any` with `boolean`, adding an explicit return type, and using `Boolean(val)` for type coercion improves type safety and usability.
// Why: Using `any` is a anti-pattern in TypeScript as it disables type checking for that parameter. The explicit return type is missing. The logic `val === true` is strict equality which returns `false` for truthy non-boolean values (like 1 or 'true'), which may be an unintended behavior for a health check that often receives varied input types before proper validation. Using `Boolean(val)` is a safer standard coercion.
export function checkHealth(val: any) {
  const status = val === true;
  return status;
}