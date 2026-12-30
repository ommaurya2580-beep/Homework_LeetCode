// [Cadence Suggestion] The function checkHealth uses unnecessary Boolean() coercion and lacks documentation, creating a risk that a non-boolean value bypasses TypeScript's type system at runtime and silently becomes true/false, masking upstream type errors. Additionally, the function is missing a JSDoc comment, which is considered a documentation gap in a strict maintenance context.
// Why: Using Boolean(val) on something typed as boolean is redundant and can hide runtime type mismatches. A strict maintainer would prefer a direct return of val (or strict equality check) to fail fast on non-boolean inputs, and the function should be documented with JSDoc for clarity and tooling support.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
