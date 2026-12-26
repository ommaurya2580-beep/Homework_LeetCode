// [Cadence Suggestion] Missing JSDoc documentation for the exported function checkHealth
// Why: The exported function checkHealth lacks JSDoc annotations, which is critical for API discoverability and IDE support. Since this is the main entry point of the module, proper documentation is a must-have for any external consumer of this module.
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
