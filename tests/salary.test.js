import { describe, it, expect } from 'vitest';
import { calculateSalary } from '../src/tools/salary.js';

describe('Salary Calculator', () => {
  it('deducts tax and other deductions', () => {
    const result = calculateSalary(1000, 10, 50);
    expect(result.tax).toBe(100);
    expect(result.net).toBe(850);
  });

  it('treats missing deductions as zero', () => {
    const result = calculateSalary(2000, 0);
    expect(result.tax).toBe(0);
    expect(result.otherDeductions).toBe(0);
    expect(result.net).toBe(2000);
  });

  it('accepts empty strings for optional fields', () => {
    expect(calculateSalary(500, '', '').net).toBe(500);
  });

  it('rejects a negative gross salary', () => {
    expect(() => calculateSalary(-100, 10, 0)).toThrow();
  });

  it('rejects a tax rate above 100%', () => {
    expect(() => calculateSalary(1000, 120, 0)).toThrow();
  });

  it('rejects deductions larger than the salary', () => {
    expect(() => calculateSalary(1000, 10, 950)).toThrow(/cannot add up/);
  });
});
