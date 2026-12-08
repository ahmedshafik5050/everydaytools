import { calculateTip } from '../tools/tip.js';
import { formatDecimal, formatNumber } from '../utils/formatting.js';
import { initTool } from './tool-form.js';

initTool({
  id: 'tip',
  compute: ({ billAmount, tipPercent, people }) => calculateTip(billAmount, tipPercent, people),
  build: (result) => ({
    headline: formatDecimal(result.perPerson, 2),
    rows: [
      { label: 'Bill amount', value: formatDecimal(result.billAmount, 2) },
      { label: `Tip (${formatNumber(result.tipPercent)}%)`, value: formatDecimal(result.tip, 2) },
      { label: 'Total bill', value: formatDecimal(result.total, 2) },
      { label: 'People', value: formatNumber(result.people) },
      { label: 'Amount per person', value: formatDecimal(result.perPerson, 2) },
      { label: 'Tip per person', value: formatDecimal(result.tipPerPerson, 2) },
    ],
  }),
});
