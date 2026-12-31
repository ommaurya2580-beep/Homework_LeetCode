// [Cadence Suggestion] Found a unnecessary function in the entry file that serves no purpose and misleads consumers about the module's API.
// Why: The exported `checkHealth` function is a trivial no-op that just wraps a boolean in `Boolean()` (which is redundant). In a file named `src/index.ts`, which is typically the public API of a package, this creates a confusing/misleading API surface. It is not a shared utility, has no tests referencing it in vision, and risks being confused with an actual health-check utility or a feature flag. It should be removed.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
