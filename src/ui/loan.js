import { buildYearlySchedule, calculateLoan } from '../tools/loan.js';
import { formatDecimal, formatNumber } from '../utils/formatting.js';
import { initTool } from './tool-form.js';

initTool({
  id: 'loan',
  compute: ({ principal, annualRate, years }) => calculateLoan(principal, annualRate, years),
  build: (result) => {
    const schedule = buildYearlySchedule(result);
    return {
      headline: `${formatDecimal(result.monthlyPayment, 2)} per month`,
      rows: [
        { label: 'Loan amount', value: formatDecimal(result.principal, 2) },
        { label: 'Annual interest rate', value: `${formatNumber(result.annualRate)}%` },
        { label: 'Number of payments', value: formatNumber(result.months) },
        { label: 'Monthly payment', value: formatDecimal(result.monthlyPayment, 2) },
        { label: 'Total payment', value: formatDecimal(result.totalPayment, 2) },
        { label: 'Total interest', value: formatDecimal(result.totalInterest, 2) },
      ],
      table: {
        caption: 'Year by year',
        head: ['Year', 'Principal paid', 'Interest paid', 'Balance left'],
        rows: schedule.map((row) => [
          formatNumber(row.year),
          formatDecimal(row.principalPaid, 2),
          formatDecimal(row.interestPaid, 2),
          formatDecimal(row.balance, 2),
        ]),
      },
      note: 'Assumes a fixed rate and equal monthly payments. Bank fees and insurance are not included.',
    };
  },
});
