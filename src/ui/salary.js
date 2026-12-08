import { calculateSalary } from '../tools/salary.js';
import { formatCurrency } from '../utils/formatting.js';
import { initTool } from './tool-form.js';

initTool({
  id: 'salary',
  compute: ({ grossSalary, taxPercent, otherDeductions }) =>
    calculateSalary(grossSalary, taxPercent, otherDeductions),
  build: (result) => {
    const form = document.querySelector('form[data-tool="salary"]');
    const currency = form?.elements?.currency?.value || 'USD';
    const period = form?.elements?.period?.value || 'Monthly';
    const money = (value) => formatCurrency(value, currency, { decimals: 2 });

    return {
      headline: money(result.net),
      rows: [
        { label: `Gross salary (${period.toLowerCase()})`, value: money(result.gross) },
        { label: `Estimated tax (${result.taxPercent}%)`, value: money(result.tax) },
        { label: 'Other deductions', value: money(result.otherDeductions) },
        { label: `Net pay (${period.toLowerCase()})`, value: money(result.net) },
      ],
      note: 'Estimate only. One flat rate is applied, with no country tax rules, bands or social insurance.',
    };
  },
});
