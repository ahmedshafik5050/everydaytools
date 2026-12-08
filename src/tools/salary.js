import { assertRange, toNumber, roundTo } from '../utils/validation.js';

export const SALARY_PERIODS = ['Hourly', 'Weekly', 'Monthly', 'Yearly'];

/**
 * Gross to net salary estimate. Amounts stay in the pay period the visitor
 * chooses; nothing is annualised, so no conversion rule is implied.
 * @returns {{ gross:number, taxPercent:number, tax:number, otherDeductions:number, net:number }}
 */
export function calculateSalary(grossSalary, taxPercent = 0, otherDeductions = 0) {
  const gross = toNumber(grossSalary, 'Gross salary');
  const taxRate = toNumber(taxPercent === '' || taxPercent === null || taxPercent === undefined ? 0 : taxPercent, 'Tax percentage');
  const deductions = toNumber(
    otherDeductions === '' || otherDeductions === null || otherDeductions === undefined ? 0 : otherDeductions,
    'Other deductions',
  );

  assertRange(gross, 'Gross salary', { min: 0 });
  assertRange(taxRate, 'Tax percentage', { min: 0, max: 100 });
  assertRange(deductions, 'Other deductions', { min: 0 });

  const tax = roundTo((gross * taxRate) / 100, 6);
  if (tax + deductions > gross) {
    throw new Error('Tax and other deductions cannot add up to more than the gross salary.');
  }
  const net = roundTo(gross - tax - deductions, 6);

  return { gross, taxPercent: taxRate, tax, otherDeductions: deductions, net };
}
