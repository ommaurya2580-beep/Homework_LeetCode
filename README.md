# ommaurya2580-beep/Homework_LeetCode

<!-- cadence-audit:start -->
## Cadence Maintenance Notes
### Automated Review: `src/index.ts`
- **Summary:** Fix overly restrictive boolean check in checkHealth
- **Details:** The function strictly checks `val === true`, which causes any truthy value other than the boolean literal `true` (such as strings, numbers, or other objects) to be incorrectly evaluated as unhealthy (`false`). It should use Boolean coercion or truthiness checking if it intends to validate health states generally.
<!-- cadence-audit:end -->
