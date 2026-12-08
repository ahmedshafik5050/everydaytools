import { describe, it, expect } from 'vitest';
import { calculateTip } from '../src/tools/tip.js';

describe('Tip Calculator', () => {
  it('splits 100 with a 10% tip between two people', () => {
    const result = calculateTip(100, 10, 2);
    expect(result.tip).toBe(10);
    expect(result.total).toBe(110);
    expect(result.perPerson).toBe(55);
  });

  it('defaults to one person', () => {
    expect(calculateTip(50, 20).perPerson).toBe(60);
  });

  it('handles a zero tip', () => {
    const result = calculateTip(30, 0, 3);
    expect(result.tip).toBe(0);
    expect(result.perPerson).toBe(10);
  });

  it('rounds per-person amounts', () => {
    expect(calculateTip(100, 15, 3).perPerson).toBe(38.333333);
  });

  it('rejects zero people', () => {
    expect(() => calculateTip(100, 10, 0)).toThrow();
  });

  it('rejects fractional people', () => {
    expect(() => calculateTip(100, 10, 2.5)).toThrow(/whole number/);
  });

  it('rejects a tip above 100%', () => {
    expect(() => calculateTip(100, 150, 1)).toThrow();
  });
});
