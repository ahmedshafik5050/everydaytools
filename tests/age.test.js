import { describe, it, expect } from 'vitest';
import { calculateAge } from '../src/tools/age.js';

describe('Age Calculator', () => {
  it('counts 25 years between fixed dates', () => {
    const result = calculateAge('2000-01-01', '2025-01-01');
    expect(result).toMatchObject({ years: 25, months: 0, days: 0 });
  });

  it('counts total days lived', () => {
    const result = calculateAge('2000-01-01', '2025-01-01');
    const expected = Math.round((Date.UTC(2025, 0, 1) - Date.UTC(2000, 0, 1)) / 86400000);
    expect(result.totalDays).toBe(expected);
  });

  it('handles a leap day birthday', () => {
    expect(calculateAge('2000-02-29', '2024-02-29')).toMatchObject({ years: 24, months: 0, days: 0 });
    expect(calculateAge('2000-02-29', '2025-02-28')).toMatchObject({ years: 24, months: 11, days: 30 });
  });

  it('handles end-of-month targets', () => {
    expect(calculateAge('2020-01-31', '2021-02-28')).toMatchObject({ years: 1, months: 0, days: 28 });
  });

  it('rejects a birth date in the future', () => {
    expect(() => calculateAge('2030-01-01', '2025-01-01')).toThrow(/future/);
  });

  it('rejects a target date before birth', () => {
    expect(() => calculateAge('2020-05-05', '2020-05-04')).toThrow(/future/);
  });

  it('rejects an invalid date', () => {
    expect(() => calculateAge('2023-02-30', '2024-01-01')).toThrow(/valid date/);
  });

  it('defaults the target date to today', () => {
    const result = calculateAge('2000-01-01');
    expect(result.years).toBeGreaterThanOrEqual(25);
  });
});
