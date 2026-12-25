// [Cadence Suggestion] Exported function 'checkHealth' lacks JSDoc documentation for signature, parameters, and return value.
// Why: Missing JSDoc annotations reduce API discoverability and IDE autocomplete quality for consumers of this TypeScript module, despite the parameter and return type being defined.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
