import { assertRange, toNumber, roundTo } from '../utils/validation.js';

/**
 * Discount on a price.
 * @returns {{ originalPrice:number, discountPercent:number, discountAmount:number, finalPrice:number, savedPercent:number }}
 */
export function calculateDiscount(originalPrice, discountPercent) {
  const price = toNumber(originalPrice, 'Original price');
  const percent = toNumber(discountPercent, 'Discount');

  assertRange(price, 'Original price', { min: 0 });
  assertRange(percent, 'Discount', { min: 0, max: 100 });

  const discountAmount = roundTo((price * percent) / 100, 6);
  const finalPrice = roundTo(price - discountAmount, 6);

  return {
    originalPrice: price,
    discountPercent: percent,
    discountAmount,
    finalPrice,
    savedPercent: percent,
  };
}
