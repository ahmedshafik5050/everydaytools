import { describe, it, expect } from 'vitest';
import { calculateLoan, buildYearlySchedule } from '../src/tools/loan.js';

describe('Loan Calculator', () => {
  it('divides a zero-interest loan evenly', () => {
    const result = calculateLoan(12000, 0, 1);
    expect(result.monthlyPayment).toBe(1000);
    expect(result.totalPayment).toBe(12000);
    expect(result.totalInterest).toBe(0);
  });

  it('matches the standard payment formula at 12% for one year', () => {
    const result = calculateLoan(12000, 12, 1);
    expect(result.monthlyPayment).toBe(1066.19);
    expect(result.months).toBe(12);
  });

  it('reports total interest above zero for an interest-bearing loan', () => {
    const result = calculateLoan(10000, 5, 3);
    expect(result.totalInterest).toBeGreaterThan(0);
    expect(result.totalPayment).toBeCloseTo(result.monthlyPayment * 36, 1);
  });

  it('builds a yearly schedule that clears the balance', () => {
    const result = calculateLoan(12000, 12, 2);
    const schedule = buildYearlySchedule(result);
    expect(schedule).toHaveLength(2);
    expect(schedule.at(-1).balance).toBe(0);
    const principalPaid = schedule.reduce((sum, row) => sum + row.principalPaid, 0);
    expect(principalPaid).toBeCloseTo(12000, 0);
  });

  it('rejects a zero loan amount', () => {
    expect(() => calculateLoan(0, 5, 1)).toThrow(/greater than zero/);
  });

  it('rejects a rate above 100%', () => {
    expect(() => calculateLoan(1000, 101, 1)).toThrow();
  });

  it('rejects a term outside 1 to 50 years', () => {
    expect(() => calculateLoan(1000, 5, 0)).toThrow();
    expect(() => calculateLoan(1000, 5, 51)).toThrow();
    expect(() => calculateLoan(1000, 5, 2.5)).toThrow(/whole number/);
  });
});
