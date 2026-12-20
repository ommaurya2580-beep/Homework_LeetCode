// [Cadence Suggestion] The function `checkHealth` performs a redundant boolean coercion that is already typed and likely over-enforced at the boundary, masking upstream bugs where a truthy/falsy value is coerced unexpectedly. The current implementation is correct for `boolean` inputs but fragile: it accepts anything due to the exported API and coerces values, hiding logic errors.
// Why: Using `Boolean(val)` in the body is redundant given the parameter type and defensive masking: if a caller wrongly passes `1`, `0`, `"` or `null`, the function hides the mistake. Additionally, there is no documentation explaining the intended contract of `checkHealth`. This creates a subtle logic risk and reduces code clarity. A strict maintainer would either enforce type checking (e.g., use `Number.isInteger`/`typeof`) or add a docstring explaining that it is a pass-through health signal expecting pre-validated booleans.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
