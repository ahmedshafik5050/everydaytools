import { describe, it, expect } from 'vitest';
import { calculateDiscount } from '../src/tools/discount.js';

describe('Discount Calculator', () => {
  it('takes 25% off 200', () => {
    const result = calculateDiscount(200, 25);
    expect(result.discountAmount).toBe(50);
    expect(result.finalPrice).toBe(150);
  });

  it('takes 100% off', () => {
    expect(calculateDiscount(100, 100).finalPrice).toBe(0);
  });

  it('allows a zero discount', () => {
    expect(calculateDiscount(80, 0).finalPrice).toBe(80);
  });

  it('keeps cents exact for decimal prices', () => {
    expect(calculateDiscount(19.99, 15).discountAmount).toBe(2.9985);
    expect(calculateDiscount(19.99, 15).finalPrice).toBe(16.9915);
    expect(calculateDiscount(19.99, 20).finalPrice).toBe(15.992);
  });

  it('rejects a negative price', () => {
    expect(() => calculateDiscount(-5, 10)).toThrow();
  });

  it('rejects a discount above 100%', () => {
    expect(() => calculateDiscount(100, 101)).toThrow();
  });
});
