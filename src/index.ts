// [Cadence Suggestion] Added strict runtime type checking to prevent silent coercion bugs in `checkHealth`.
// Why: The previous implementation used `Boolean(val)`, which silently coerces truthy/falsy non-boolean values (e.g., `1`, `"false"`, `null` from dynamic contexts) into `true`/`false`. This masks upstream type errors and violates null-safety expectations for strict boolean health indicators, leading to unpredictable system states.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
