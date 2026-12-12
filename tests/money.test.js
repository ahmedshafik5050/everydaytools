import { describe, it, expect } from 'vitest';
import { centsToMoney, divideRoundHalfUp, toUnits } from '../src/utils/money.js';

const cents = (raw, options = { decimals: 2, min: 0, max: 1000000 }) => toUnits(raw, 'Bill amount', options);

describe('reading a decimal as whole units', () => {
  it('reads exact two-decimal amounts', () => {
    expect(cents('1.00')).toBe(100);
    expect(cents('1.01')).toBe(101);
    expect(cents('0.99')).toBe(99);
    expect(cents('2.67')).toBe(267);
    expect(cents('2.68')).toBe(268);
    expect(cents('100')).toBe(10000);
    expect(cents('0')).toBe(0);
    expect(cents('.5')).toBe(50);
    expect(cents('1.5')).toBe(150);
    expect(cents('1000000.00')).toBe(100000000);
  });

  it('refuses a value finer than a cent instead of rounding it', () => {
    expect(() => cents('1.005')).toThrow(/at most 2 decimal places/);
    expect(() => cents('2.675')).toThrow(/at most 2 decimal places/);
    expect(() => cents('1.004')).toThrow(/at most 2 decimal places/);
    expect(() => cents('1.006')).toThrow(/at most 2 decimal places/);
    expect(() => cents('2.674')).toThrow(/at most 2 decimal places/);
    expect(() => cents('2.676')).toThrow(/at most 2 decimal places/);
    expect(() => cents('0.001')).toThrow(/at most 2 decimal places/);
  });

  it('never turns 1.005 into 1.00 the way a float multiplication would', () => {
    // The reason this module exists: 1.005 * 100 is 100.49999999999999, so a
    // Math.round of it silently loses the half cent. The value is refused here
    // and 1.00 still reads as exactly one currency unit.
    expect(Math.round(1.005 * 100)).toBe(100);
    expect(cents('1.00')).toBe(100);
    expect(() => cents(1.005)).toThrow(/at most 2 decimal places/);
    expect(() => cents(2.675)).toThrow(/at most 2 decimal places/);
  });

  it('reads percentages as basis points', () => {
    const points = (raw) => toUnits(raw, 'Tip percentage', { decimals: 2, min: 0, max: 100 });
    expect(points('12.5')).toBe(1250);
    expect(points('15')).toBe(1500);
    expect(points('0')).toBe(0);
    expect(points('100')).toBe(10000);
    expect(points('0.01')).toBe(1);
    expect(() => points('33.333')).toThrow(/at most 2 decimal places/);
    expect(() => points('100.01')).toThrow(/between 0 and 100/);
  });

  it('holds the bounds it is given', () => {
    expect(() => cents('1000000.01')).toThrow(/between 0 and 1000000/);
    expect(() => cents('-1')).toThrow(/between 0 and 1000000/);
    expect(() => cents('999999999999999999999')).toThrow(/between 0 and 1000000/);
  });

  it('rejects text that is not a number, and an empty field', () => {
    expect(() => cents('ten')).toThrow(/must be a number/);
    expect(() => cents('1,000')).toThrow(/must be a number/);
    expect(() => cents('1.2.3')).toThrow(/must be a number/);
    expect(() => cents('')).toThrow(/required/);
    expect(() => cents('   ')).toThrow(/required/);
    expect(() => cents(null)).toThrow(/required/);
    expect(() => cents(undefined)).toThrow(/required/);
    expect(() => cents(Number.NaN)).toThrow(/must be a number/);
    expect(() => cents(Number.POSITIVE_INFINITY)).toThrow(/must be a number/);
  });

  it('refuses exponent notation rather than guessing what it means', () => {
    expect(() => cents(1e21)).toThrow(/between 0 and 1000000/);
    expect(() => cents(1e-7)).toThrow(/at most 2 decimal places/);
  });

  it('refuses a computed float that is not a clean decimal', () => {
    // 0.1 + 0.2 is 0.30000000000000004, so it is not a cent amount at all.
    expect(() => cents(0.1 + 0.2)).toThrow(/at most 2 decimal places/);
    expect(cents(0.1)).toBe(10);
    expect(cents(0.3)).toBe(30);
  });

  it('always returns a safe integer', () => {
    for (const value of ['0', '0.01', '1000000.00', '999999.99']) {
      expect(Number.isSafeInteger(toUnits(value, 'Bill amount', { decimals: 2, min: 0, max: 1000000 }))).toBe(true);
    }
  });
});

describe('dividing money without losing a cent', () => {
  it('rounds a half up', () => {
    expect(divideRoundHalfUp(5000, 10000)).toBe(1);
    expect(divideRoundHalfUp(4999, 10000)).toBe(0);
    expect(divideRoundHalfUp(15000, 10000)).toBe(2);
    expect(divideRoundHalfUp(25000, 10000)).toBe(3);
    expect(divideRoundHalfUp(19999, 10000)).toBe(2);
    expect(divideRoundHalfUp(20000, 10000)).toBe(2);
    expect(divideRoundHalfUp(1, 10000)).toBe(0);
    expect(divideRoundHalfUp(0, 10000)).toBe(0);
  });

  it('refuses a denominator it cannot divide by', () => {
    expect(() => divideRoundHalfUp(10, 0)).toThrow(RangeError);
    expect(() => divideRoundHalfUp(10.5, 10000)).toThrow(RangeError);
  });

  it('turns cents back into a money amount', () => {
    expect(centsToMoney(2160)).toBe(21.6);
    expect(centsToMoney(5)).toBe(0.05);
    expect(centsToMoney(0)).toBe(0);
    expect(centsToMoney(400000000)).toBe(4000000);
  });
});
