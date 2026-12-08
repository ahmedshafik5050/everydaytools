import { calculateDiscount } from '../tools/discount.js';
import { formatDecimal, formatPercent } from '../utils/formatting.js';
import { initTool } from './tool-form.js';

initTool({
  id: 'discount',
  compute: ({ originalPrice, discountPercent }) => calculateDiscount(originalPrice, discountPercent),
  build: (result) => ({
    headline: formatDecimal(result.finalPrice, 2),
    rows: [
      { label: 'Original price', value: formatDecimal(result.originalPrice, 2) },
      { label: 'Discount amount', value: formatDecimal(result.discountAmount, 2) },
      { label: 'Final price', value: formatDecimal(result.finalPrice, 2) },
      { label: 'Discount applied', value: formatPercent(result.savedPercent) },
    ],
  }),
});
