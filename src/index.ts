// [Cadence Suggestion] Missing JSDoc documentation for exported function 'checkHealth'
// Why: The function 'checkHealth' is a public API surface (exported function) and lacks JSDoc documentation. This hinders API discoverability and IDE intellisense for downstream consumers. Adding JSDoc improves type inference documentation and generates proper API docs if tooling is configured.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
