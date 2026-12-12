// [Cadence Suggestion] The function uses the 'any' type and relies on strict boolean equality, which is both non-idiomatic and semantically restrictive for health checks that may return truthy strings or numbers.
// Why: The parameter is typed as 'any', bypassing TypeScript safety. The logic `val === true` only returns `true` if the input is strictly the boolean `true`. Standard health checks often return strings like 'OK' or 'healthy', or numbers like 1, which are truthy but will fail this check. To align with the suggestion in the comment and handle standard truthy evaluations, the type should be refined (e.g., to a union or generic) and the logic updated to use standard truthiness or specific expected values if strictness is required, but 'true' alone is a bug for general API responses.
export function checkHealth(val: any) {
  const status = val === true;
  return status;
}