export const wordCounterTool = {
  id: 'wordCounter',
  slug: 'word-counter',
  name: 'Word Counter',
  navName: 'Word count',
  title: 'Word Counter: Words, Characters, Sentences and Reading Time',
  metaDescription:
    'Paste text to count words, characters with and without spaces, sentences, paragraphs and reading time. The counting rules are stated on the page.',
  h1: 'Word Counter',
  lead: 'Paste any text to count words, characters, sentences and paragraphs as you type.',
  icon: 'text',
  keywords: 'word count, characters, letters, sentences, paragraphs, reading time, essay, essay limit',
  calculatorHeading: 'Count the words in your text',
  fields: [
    {
      id: 'text',
      label: 'Your text',
      type: 'textarea',
      placeholder: 'Paste or type your text here. Counts update as you type.',
      rows: '12',
      help: 'Nothing leaves your browser. The text is not saved or sent.',
    },
  ],
  submitLabel: 'Count words',
  resultTitle: 'Counts',
  headlineKey: 'words',
  explanation: [
    'Words are counted by splitting on whitespace, so "well-known" is one word and so is "2026". A line break counts as a separator, which means a bulleted list reports one word per item even when the items are phrases rather than sentences. That matches most text editors, and it is the rule this page uses, stated here so you can tell when a different tool will disagree.',
    'Sentences follow a single rule: a run of full stops, exclamation marks, question marks or the Arabic question mark ends a sentence when it is followed by a space or by the end of the text. Text without end punctuation therefore reports zero sentences, even when it reads like one. Paragraphs are counted by blank lines, which is how submission forms and most editors define a paragraph.',
    'Characters are counted as visible characters, so an accented letter or an emoji counts once even though some systems store it in two units. Reading time assumes 200 words a minute and rounds up, so any text over 200 words reports at least two minutes. Everything is calculated in the page as you type, and nothing you paste is stored or transmitted.',
  ],
  howTo: [
    {
      title: 'Paste or type your text',
      text: 'Drop the text into the box. Counts update on every keystroke, so there is no button to press and no way to forget one.',
    },
    {
      title: 'Read the counts you need',
      text: 'Words, characters with and without spaces, sentences, paragraphs and reading time all come from the same text at the same moment.',
    },
    {
      title: 'Compare with the limit you are writing to',
      text: 'Check the word figure against an essay or article limit, or the character figure against a field that counts characters. Use the figure without spaces for translation quotes, which are usually priced that way.',
    },
    {
      title: 'Clear the box to start again',
      text: 'Reset empties the field and returns the counts to zero. There is no draft stored anywhere, so nothing needs deleting afterwards.',
    },
  ],
  formulas: [
    { label: 'Words', text: 'split the trimmed text on runs of whitespace, then count the pieces' },
    { label: 'Characters', text: 'count visible characters, including spaces and punctuation' },
    { label: 'Characters without spaces', text: 'remove every space, tab and line break, then count what is left' },
    { label: 'Sentences', text: 'count runs of . ! ? ؟ that end at whitespace or at the end of the text' },
    { label: 'Paragraphs', text: 'split on blank lines, then count the blocks that contain anything' },
    { label: 'Reading time', text: 'ceiling of words ÷ 200, with a minimum of one minute for any non-empty text' },
  ],
  variables: [
    { symbol: 'words', meaning: 'pieces of text separated by whitespace, which is what most word limits count' },
    { symbol: 'characters', meaning: 'every visible character, spaces included, which is what character limits count' },
    { symbol: 'characters without spaces', meaning: 'the same count with all whitespace removed, used for translation pricing and some print specifications' },
    { symbol: 'reading time', meaning: 'an estimate at 200 words per minute, rounded up to whole minutes' },
  ],
  examples: [
    {
      title: 'Two words, no sentence',
      lines: [
        'The text "Hello world" contains 2 words and 11 characters, 10 of them without the space.',
        'It has no end punctuation, so the sentence count is 0 under the rule on this page, and the paragraph count is 1.',
        'Reading time is 1 minute, the minimum for any non-empty text.',
      ],
    },
    {
      title: 'Where the reading time jumps',
      lines: [
        'A text of exactly 400 words divides into 2 minutes, because 400 ÷ 200 = 2.',
        'One more word makes it 401, and 401 ÷ 200 = 2.005, which rounds up to 3 minutes.',
        'That step is not a bug: reading time is reported in whole minutes, so it jumps at each multiple of 200 rather than creeping up smoothly.',
      ],
    },
    {
      title: 'A sentence in Arabic',
      lines: [
        'The text "كيف حالك؟ أنا بخير." contains 4 words, 19 characters and 2 sentences.',
        'The Arabic question mark ends the first sentence, which is why the counter recognises it alongside the Latin question mark.',
        'Written the same way with no punctuation, the same words would report 0 sentences and 1 paragraph.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Why is the count different from my word processor?',
      a: 'Editors disagree about hyphenated words, numbers with separators and standalone dashes. A phrase like "state-of-the-art" is one word here and can be one or four in another tool. If a limit is strict, check which tool the person setting the limit will use, and leave a margin rather than landing exactly on the number.',
    },
    {
      q: 'Why does my text show zero sentences?',
      a: 'Sentences are counted from end punctuation only. A heading, a caption or a line without a full stop, question mark or exclamation mark reads as zero sentences. That rule is the same one most counters use, and it is stated on the page rather than hidden, so you can judge whether the figure means what you need.',
    },
    {
      q: 'Do emoji and accented letters count as one character?',
      a: 'Here they do, because the count is of visible characters. Some systems count storage units instead, so an emoji can register as two and a character like é can register as one or two depending on how it was typed. For a hard character limit, stay a few characters under it rather than trusting any single counter.',
    },
    {
      q: 'How many characters should a meta description be?',
      a: 'Around 150 to 160 characters including spaces, which is what most search results show before cutting off. Use the characters figure with spaces, not the word count, and check the first 120 characters read well on their own in case the rest is truncated.',
    },
    {
      q: 'How are paragraphs counted?',
      a: 'By blank lines between blocks of text. A single line break inside a block keeps it as one paragraph, which matches how HTML and most forms treat paragraphs. Paste from a PDF and you may get a paragraph per line, so the count can look high until the stray line breaks are removed.',
    },
    {
      q: 'Is the text saved or sent anywhere?',
      a: 'No. The counting runs in the page as you type, there is no request to a server, and nothing is written to storage. Closing the tab discards the text, so copy anything you want to keep before you leave.',
    },
  ],
  notes: [],
  related: ['percentage-calculator', 'age-calculator', 'salary-calculator'],
  seeAlso: [
    {
      slug: 'percentage-calculator',
      before: 'If you need to know how far through a word limit you are, ',
      link: 'the percentage calculator',
      after: ' turns words written and words allowed into a share of the target.',
    },
    {
      slug: 'age-calculator',
      before: 'For the dates that usually sit alongside a piece of writing, such as a deadline or a publication date, ',
      link: 'the age calculator',
      after: ' measures the gap between two calendar dates.',
    },
    {
      slug: 'home',
      before: 'The rest of the set is on ',
      link: 'the EverydayTools home page',
      after: ', including the money tools.',
    },
  ],
};
