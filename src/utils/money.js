import { assertRange, ValidationError } from './validation.js';

/**
 * Exact decimal reading for money and percentages.
 *
 * A bill typed as 1.005 must not become 1.00 because 1.005 × 100 is
 * 100.49999999999999 in binary floating point. Nothing here multiplies a
 * decimal by 100: the typed text is read digit by digit into a whole number of
 * the smallest unit, using BigInt for the arithmetic, so the conversion is
 * exact by construction. A value with more decimal places than the unit has is
 * refused with a message rather than quietly rounded or counted as zero.
 *
 * The same reader serves percentages in basis points (12.5% -> 1250), which is
 * what lets the tip itself be worked out with integers only.
 */

const DECIMAL_TEXT = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/;

/**
 * Read one typed decimal as a whole number of the smallest unit.
 * @param {string|number} raw the value as typed, or a number from code
 * @param {string} label the field name used in error messages
 * @param {{decimals?: number, min?: number, max?: number}} [options]
 *   decimals: how many decimal places the unit has (2 = cents or basis points)
 *   min, max: bounds on the value itself, not on the unit count
 * @returns {number} a safe integer count of units
 */
export function toUnits(raw, label, { decimals = 2, min = -Infinity, max = Infinity } = {}) {
  if (raw === null || raw === undefined) throw new ValidationError(`${label} is required.`);

  const text = String(raw).trim();
  if (text === '') throw new ValidationError(`${label} is required.`);
  if (typeof raw === 'number' && !Number.isFinite(raw)) {
    throw new ValidationError(`${label} must be a number.`);
  }

  // Exponent notation never comes from a form field. Such a value is either
  // far outside the allowed range or smaller than the smallest unit.
  if (typeof raw === 'number' && /[eE]/.test(text)) {
    if (Math.abs(raw) >= 1) assertRange(raw, label, { min, max });
    throw new ValidationError(`${label} must have at most ${decimals} decimal places.`);
  }

  if (!DECIMAL_TEXT.test(text)) throw new ValidationError(`${label} must be a number.`);

  assertRange(Number(text), label, { min, max });

  const negative = text.startsWith('-');
  const digits = text.replace(/^[+-]/, '');
  const [whole = '0', fraction = ''] = digits.split('.');

  if (fraction.length > decimals) {
    throw new ValidationError(`${label} must have at most ${decimals} decimal places.`);
  }

  const scale = 10n ** BigInt(decimals);
  const padded = fraction.padEnd(decimals, '0');
  const units = BigInt(whole) * scale + (padded === '' ? 0n : BigInt(padded));
  const value = Number(negative ? -units : units);

  if (!Number.isSafeInteger(value)) {
    throw new ValidationError(`${label} is too large to count to the smallest unit.`);
  }

  return value;
}

/**
 * Divide two non-negative whole numbers, rounding a half up, with integers
 * only. 5000 over 10000 is 1, not 0, and the result never depends on how a
 * binary fraction happens to land.
 */
export function divideRoundHalfUp(numerator, denominator) {
  if (!Number.isSafeInteger(numerator) || !Number.isSafeInteger(denominator) || denominator <= 0) {
    throw new RangeError('divideRoundHalfUp needs whole numbers, with a positive denominator.');
  }
  const whole = Math.floor(numerator / denominator);
  const remainder = numerator - whole * denominator;
  return remainder * 2 >= denominator ? whole + 1 : whole;
}

/** Whole cents as a money amount for display and for the result object. */
export function centsToMoney(cents) {
  return cents / 100;
}
