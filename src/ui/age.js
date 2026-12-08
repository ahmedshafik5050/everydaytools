import { calculateAge } from '../tools/age.js';
import { formatNumber } from '../utils/formatting.js';
import { todayISO } from '../utils/validation.js';
import { initTool } from './tool-form.js';

// A target date in the future is allowed; only the date of birth is capped.
const targetInput = document.querySelector('form[data-tool="age"] [name="targetDate"]');
if (targetInput) targetInput.value = '';

initTool({
  id: 'age',
  compute: ({ birthDate, targetDate }) => {
    const target = targetDate && targetDate.trim() !== '' ? targetDate : todayISO();
    return calculateAge(birthDate, target);
  },
  build: (result) => ({
    headline: `${result.years} years, ${result.months} months, ${result.days} days`,
    rows: [
      { label: 'Years', value: formatNumber(result.years) },
      { label: 'Months', value: formatNumber(result.months) },
      { label: 'Days', value: formatNumber(result.days) },
      { label: 'Total days', value: formatNumber(result.totalDays) },
      { label: 'Total whole months', value: formatNumber(result.totalMonths) },
      { label: 'Date of birth', value: result.birthDate },
      { label: 'Measured on', value: result.targetDate },
    ],
  }),
});
