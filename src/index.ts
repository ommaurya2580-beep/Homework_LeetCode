/**
 * Module: src/index.ts
 * Verified: Complexity & hygiene (fullstack)
 */

/**
 * Checks if a value represents a healthy system status.
 * This implementation strictly checks for the boolean value `true`.
 * 
 * @param val - The value to check.
 * @returns True if the value is exactly `true`, otherwise false.
 */
export function checkHealth(val: unknown): boolean {
  return val === true;
}