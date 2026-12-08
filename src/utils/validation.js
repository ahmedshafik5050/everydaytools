/**
 * Small, dependency-free input validation helpers.
 * Every calculator uses these so error messages stay consistent between
 * the page UI and the unit tests.
 */

export class ValidationError extends Error {
  constructor(message, field = null) {
    super(message);
    this.name = 'ValidationError';
    this.field = field;
  }
}

/** Turn a form value into a finite number, or throw a ValidationError. */
export function toNumber(raw, label = 'Value') {
  if (raw === null || raw === undefined) {
    throw new ValidationError(`${label} is required.`);
  }
  if (typeof raw === 'number') {
    if (!Number.isFinite(raw)) throw new ValidationError(`${label} must be a finite number.`);
    return raw;
  }
  const text = String(raw).trim();
  if (text === '') throw new ValidationError(`${label} is required.`);
  const value = Number(text);
  if (!Number.isFinite(value)) throw new ValidationError(`${label} must be a number.`);
  return value;
}

/** Inclusive range check. */
export function assertRange(value, label, { min = -Infinity, max = Infinity } = {}) {
  if (value < min || value > max) {
    throw new ValidationError(`${label} ${rangePhrase(min, max)}`);
  }
  return value;
}

/** Require a whole number inside an inclusive range. */
export function assertInteger(value, label, { min = -Infinity, max = Infinity } = {}) {
  if (!Number.isInteger(value)) throw new ValidationError(`${label} must be a whole number.`);
  return assertRange(value, label, { min, max });
}

function rangePhrase(min, max) {
  if (min === -Infinity) return `must be ${formatBound(max)} or less.`;
  if (max === Infinity) return `must be ${formatBound(min)} or more.`;
  return `must be between ${formatBound(min)} and ${formatBound(max)}.`;
}

function formatBound(bound) {
  if (bound === Infinity) return 'any value';
  if (bound === -Infinity) return 'any value';
  return String(bound);
}

/** Round to a fixed number of decimals and strip floating point noise. */
export function roundTo(value, decimals = 2) {
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function isPlainDate(value) {
  return Object.prototype.toString.call(value) === '[object Date]' && !Number.isNaN(value.getTime());
}

const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * Parse a date input (yyyy-mm-dd string or Date) into a local calendar date.
 * Local components are used on purpose: the tool compares calendar days, and
 * subtracting UTC timestamps shifts results around timezone and DST changes.
 */
export function toLocalDate(input, label = 'Date') {
  if (input instanceof Date) {
    if (!isPlainDate(input)) throw new ValidationError(`${label} is not a valid date.`);
    return { year: input.getFullYear(), month: input.getMonth() + 1, day: input.getDate() };
  }
  if (typeof input === 'string') {
    if (input.trim() === '') throw new ValidationError(`${label} is required.`);
    const match = DATE_PATTERN.exec(input.trim());
    if (!match) throw new ValidationError(`${label} must be a valid date.`);
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const check = new Date(year, month - 1, day);
    if (
      check.getFullYear() !== year ||
      check.getMonth() !== month - 1 ||
      check.getDate() !== day
    ) {
      throw new ValidationError(`${label} must be a valid date.`);
    }
    return { year, month, day };
  }
  throw new ValidationError(`${label} is required.`);
}

export function daysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}

/** Today as yyyy-mm-dd in the visitor's own timezone. */
export function todayISO(now = new Date()) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
