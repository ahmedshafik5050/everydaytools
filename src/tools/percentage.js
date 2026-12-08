import { assertRange, toNumber, roundTo } from '../utils/validation.js';

/**
 * Percentage of a number: value x percentage / 100.
 * @param {number|string} value base value, zero or more
 * @param {number|string} percentage percentage, 0 to 100000
 * @returns {{ value:number, percentage:number, result:number }}
 */
export function calculatePercentage(value, percentage) {
  const base = toNumber(value, 'Value');
  const pct = toNumber(percentage, 'Percentage');
  assertRange(base, 'Value', { min: 0 });
  assertRange(pct, 'Percentage', { min: 0, max: 100000 });

  return {
    value: base,
    percentage: pct,
    result: roundTo((base * pct) / 100, 6),
  };
}
