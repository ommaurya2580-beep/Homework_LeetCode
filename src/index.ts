// [Cadence Suggestion] Lack of JSDoc for exported function 'checkHealth'
// Why: Missing JSDoc annotations limit API discoverability and IDE support. The function signature implies a specific utility, but there is no description of its exact purpose or edge case behavior (e.g., if it is intended to handle strings as well as booleans).
export function checkHealth(val: boolean): boolean {
  return Boolean(val);
}
