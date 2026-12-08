import { calculatePercentage } from '../tools/percentage.js';
import { formatNumber } from '../utils/formatting.js';
import { initTool } from './tool-form.js';

initTool({
  id: 'percentage',
  compute: ({ value, percentage }) => calculatePercentage(value, percentage),
  build: (result) => ({
    headline: formatNumber(result.result),
    rows: [
      { label: 'Value', value: formatNumber(result.value) },
      { label: 'Percentage', value: `${formatNumber(result.percentage)}%` },
      { label: 'Result', value: formatNumber(result.result) },
    ],
  }),
});
