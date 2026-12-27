// [Cadence Suggestion] Exported function 'checkHealth' lacks JSDoc documentation, hindering API discoverability and IDE intellisense.
// Why: The function is the default export of the module and represents a public API surface. As a strict maintainer, exporting functions without documentation is considered a defect because it violates standard library maintenance practices and degrades the developer experience for downstream consumers. Adding JSDoc improves type inference documentation and generates proper API docs if tooling is configured.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
