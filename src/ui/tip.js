import { calculateTip, TIP_AFTER_TAX } from '../tools/tip.js';
import { formatDecimal, formatNumber } from '../utils/formatting.js';
import { initTool } from './tool-form.js';

const money = (value) => formatDecimal(value, 2);

function shareNote(result) {
  const notes = [];

  if (result.shares.highCount > 0) {
    const higher = `${formatNumber(result.shares.highCount)} of the ${formatNumber(result.people)} people pay ${money(result.shares.high)}`;
    const lower = `the other ${formatNumber(result.shares.lowCount)} ${result.shares.lowCount === 1 ? 'pays' : 'pay'} ${money(result.shares.low)}`;
    notes.push(
      `Split to the cent: ${higher} and ${lower}, which adds up to ${money(result.total)}.`,
    );
  }

  if (result.taxAmount === 0) {
    notes.push(
      'There is no tax on this bill, so tipping before tax and tipping after tax give the same result.',
    );
  }

  return notes.join(' ');
}

initTool({
  id: 'tip',
  live: true,
  compute: ({ billAmount, tipPercent, people, taxAmount, tipBasis }) =>
    calculateTip(billAmount, tipPercent, people, { taxAmount, tipBasis }),
  build: (result) => {
    const onTax = result.tipBasis === TIP_AFTER_TAX ? 'the bill plus tax' : 'the bill before tax';
    const rows = [
      { label: 'Bill before tax', value: money(result.billAmount) },
      { label: 'Tax', value: result.taxEntered ? money(result.taxAmount) : 'None' },
    ];

    if (result.taxAmount > 0) {
      rows.push({ label: 'Bill plus tax', value: money(result.taxedTotal) });
    }

    rows.push(
      { label: `Tip (${formatNumber(result.tipPercent)}% on ${onTax})`, value: money(result.tip) },
      { label: 'Total', value: money(result.total) },
      { label: 'People', value: formatNumber(result.people) },
      { label: 'Amount per person', value: money(result.shares.low) },
      { label: 'Tip per person', value: money(result.tipShares.low) },
    );

    return {
      headline: money(result.shares.low),
      rows,
      note: shareNote(result),
    };
  },
});
