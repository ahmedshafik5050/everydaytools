import { describe, it, expect } from 'vitest';
import {
  ValidationError,
  toNumber,
  assertRange,
  assertInteger,
  roundTo,
  toLocalDate,
  daysInMonth,
  todayISO,
} from '../src/utils/validation.js';

describe('validation helpers', () => {
  it('parses numbers from form strings', () => {
    expect(toNumber(' 42.5 ', 'Value')).toBe(42.5);
    expect(toNumber(7, 'Value')).toBe(7);
  });

  it('rejects empty and non-numeric input', () => {
    expect(() => toNumber('', 'Value')).toThrow(ValidationError);
    expect(() => toNumber('abc', 'Value')).toThrow(/must be a number/);
    expect(() => toNumber(null, 'Value')).toThrow(/required/);
  });

  it('checks inclusive ranges', () => {
    expect(assertRange(0, 'Value', { min: 0, max: 10 })).toBe(0);
    expect(() => assertRange(11, 'Value', { min: 0, max: 10 })).toThrow(ValidationError);
  });

  it('checks integers', () => {
    expect(() => assertInteger(1.5, 'People')).toThrow(/whole number/);
    expect(assertInteger(2, 'People', { min: 1 })).toBe(2);
  });

  it('rounds away floating point noise', () => {
    expect(roundTo(0.1 + 0.2, 2)).toBe(0.3);
    expect(roundTo(1 / 3, 6)).toBe(0.333333);
  });

  it('parses local calendar dates and rejects impossible ones', () => {
    expect(toLocalDate('2024-02-29')).toEqual({ year: 2024, month: 2, day: 29 });
    expect(() => toLocalDate('2023-02-30')).toThrow(/valid date/);
    expect(() => toLocalDate('not-a-date')).toThrow(/valid date/);
  });

  it('knows month lengths including leap years', () => {
    expect(daysInMonth(2024, 2)).toBe(29);
    expect(daysInMonth(2025, 2)).toBe(28);
    expect(daysInMonth(2025, 4)).toBe(30);
  });

  it('formats today as yyyy-mm-dd', () => {
    expect(todayISO(new Date(2026, 11, 8))).toBe('2026-12-08');
  });
});
