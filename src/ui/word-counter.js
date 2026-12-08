import { analyzeText } from '../tools/word-counter.js';
import { formatNumber, pluralize } from '../utils/formatting.js';
import { initTool } from './tool-form.js';

initTool({
  id: 'wordCounter',
  live: true,
  compute: ({ text }) => analyzeText(text),
  build: (result) => ({
    headline: pluralize(result.words, 'word'),
    rows: [
      { label: 'Words', value: formatNumber(result.words) },
      { label: 'Characters', value: formatNumber(result.characters) },
      { label: 'Characters without spaces', value: formatNumber(result.charactersNoSpaces) },
      { label: 'Sentences', value: formatNumber(result.sentences) },
      { label: 'Paragraphs', value: formatNumber(result.paragraphs) },
      { label: 'Reading time', value: result.readingTime === 0 ? '0 minutes' : pluralize(result.readingTime, 'minute') },
    ],
  }),
});
