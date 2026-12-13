// [Cadence Suggestion] Replace unsafe 'any' type with 'unknown', fix overly strict boolean check that rejects valid truthy values (e.g., 'OK', 1, non-zero numbers), and add JSDoc documentation.
// Why: The original implementation `(val === true)` incorrectly rejects common valid health check responses like the string 'OK' or the number 1 from many APIs. Additionally, using `any` defeats TypeScript's type safety. Changing to a truthy check with `unknown` typing improves both correctness and type safety.
export function checkHealth(val: any) {
  const status = val === true;
  return status;
}