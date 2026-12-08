import { describe, it, expect } from 'vitest';
import { calculatePercentage } from '../src/tools/percentage.js';

describe('Percentage Calculator', () => {
  it('calculates 20% of 250', () => {
    expect(calculatePercentage(250, 20).result).toBe(50);
  });

  it('calculates zero percent', () => {
    expect(calculatePercentage(100, 0).result).toBe(0);
  });

  it('keeps up to six decimals', () => {
    expect(calculatePercentage(33.33, 33.33).result).toBe(11.108889);
  });

  it('accepts form strings', () => {
    expect(calculatePercentage('250', '20').result).toBe(50);
  });

  it('rejects negative values', () => {
    expect(() => calculatePercentage(-1, 20)).toThrow();
  });

  it('rejects a percentage above 100000', () => {
    expect(() => calculatePercentage(10, 100001)).toThrow();
  });

  it('rejects empty input', () => {
    expect(() => calculatePercentage('', 20)).toThrow();
  });
});
