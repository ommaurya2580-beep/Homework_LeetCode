// [Cadence Suggestion] Missing JSDoc documentation for exported function 'checkHealth' aids API discoverability and IDE intellisense.
// Why: Adding JSDoc to a public API improves developer experience by providing clear semantics and improving automatic documentation generation.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
