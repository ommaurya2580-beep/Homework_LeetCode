// [Cadence Suggestion] Redundant Boolean conversion and weak input validation risk
// Why: The function expects a boolean and returns Boolean(val), which is completely redundant since the parameter type is already boolean. Additionally, in JavaScript runtime environments (or when called with 'any'), non-boolean truthy/falsy values can be passed, bypassing the TypeScript type system. To ensure strict type safety and avoid masking caller bugs, we should perform an explicit runtime type check.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
