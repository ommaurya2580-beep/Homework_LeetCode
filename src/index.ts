// [Cadence Suggestion] Identified redundant type annotation in src/index.ts.
// Why: The parameter 'val' is explicitly typed as 'any', which negates TypeScript's type safety. This allows unintended inputs to be passed to 'checkHealth', leading to potential runtime errors or logic flaws if non-boolean values are processed elsewhere. The duplicate comment header suggests lack of version control hygiene, but the critical code defect is the unsafe typing of the input parameter.
export function checkHealth(val: any) {
  const status = val === true;
  return status;
}