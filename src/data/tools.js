/**
 * Every tool the site ships, with the copy its page needs.
 * The page generator reads this file in Node; nothing here runs in the browser.
 */

export const SITE = {
  name: 'EverydayTools',
  tagline: 'Free online tools for everyday tasks',
  description:
    'Seven free browser calculators for percentages, age, discounts, salary, tips, word counts and loans. No sign up, no downloads, results in your browser only.',
  // TODO before launch: replace with the final site URL (used for canonical
  // links, Open Graph tags, robots.txt and sitemap.xml).
  url: process.env.SITE_URL || 'https://USERNAME.github.io/everydaytools',
  // TODO before launch: replace with the address Ahmed wants on the Contact page.
  contactEmail: 'contact@example.com',
  launchYear: 2026,
};

const percentageTool = {
  id: 'percentage',
  slug: 'percentage-calculator',
  name: 'Percentage Calculator',
  navName: 'Percentage',
  title: 'Percentage Calculator: What Is X Percent of Y?',
  metaDescription:
    'Find any percentage of a number in one step. Enter a value and a percentage to get an exact result, with the formula and worked examples.',
  h1: 'Percentage Calculator',
  lead: 'Enter a value and a percentage to get the exact part that percentage represents.',
  icon: 'percent',
  keywords: 'percent, percentage, of, part, rate, increase, tax, commission',
  fields: [
    {
      id: 'value',
      label: 'Value',
      type: 'number',
      placeholder: '250',
      step: 'any',
      min: '0',
      inputmode: 'decimal',
      help: 'The number you are taking a percentage of.',
    },
    {
      id: 'percentage',
      label: 'Percentage (%)',
      type: 'number',
      placeholder: '20',
      step: 'any',
      min: '0',
      max: '100000',
      inputmode: 'decimal',
      help: 'Any value from 0 to 100000.',
    },
  ],
  submitLabel: 'Calculate percentage',
  resultTitle: 'Result',
  headlineKey: 'result',
  explanation: [
    'A percentage expresses a number as a share of one hundred. Twenty percent of 250 means twenty hundredths of 250, which is 50. This calculator answers that one question directly: what is this percentage of this value. It is the sum you need for sales tax, a pay rise, a commission, an exam score, a deposit or a savings target, and it behaves the same in every currency because the percentage simply scales whatever number you give it.',
    'Most percentage mistakes come from losing track of the base. Ten percent of a small amount is not ten percent of a large one, and a 20% cut followed by a 20% rise does not put you back where you started. The form asks for the base value in its own field so the starting number stays in view while you type.',
    'Results are shown with up to six decimal places, so fractions of a cent stay visible instead of disappearing behind rounding. If you need a currency amount, round the displayed figure to the cents you actually use. Nothing you type is sent anywhere: the calculation runs in your browser as you use the page.',
  ],
  howTo: [
    { title: 'Enter the base value', text: 'Type the full number you are taking a percentage of, such as a price, a salary or a total score. The value cannot be negative.' },
    { title: 'Enter the percentage', text: 'Type the percentage without the percent sign. Values above 100 are allowed, which is useful for growth figures such as 150%.' },
    { title: 'Press Calculate percentage', text: 'The result panel shows the answer with the inputs it used, so you can check the arithmetic at a glance.' },
    { title: 'Copy the result', text: 'Use the Copy result button to put the exact figure on your clipboard, or Reset to clear both fields and start again.' },
  ],
  formulas: [
    { label: 'Percentage of a value', text: 'result = value × percentage ÷ 100' },
  ],
  example: {
    title: 'Worked example',
    lines: [
      'You want to know what 20% of 250 is.',
      'Multiply 250 by 20 to get 5000, then divide by 100. The result is 50.',
      'Read the other way round, 50 is one fifth of 250, and one fifth is 20%.',
    ],
  },
  faqs: [
    { q: 'Can I enter decimals?', a: 'Yes. Both fields accept decimals, so 12.5% of 89.99 works exactly as you would expect. The result keeps up to six decimal places.' },
    { q: 'Can the percentage be more than 100?', a: 'Yes, up to 100000. That covers growth figures like 150% of a target or 250% of a baseline. A negative value or a negative base is rejected, because this tool answers the plain "percentage of a number" question.' },
    { q: 'How is the answer rounded?', a: 'The calculation rounds to six decimal places, which removes floating point noise without hiding a real fraction. Currency amounts are yours to round to the cents you use.' },
    { q: 'Does the page send my numbers anywhere?', a: 'No. The calculator is plain JavaScript running in your browser. There is no server call, no account and no tracking of what you type.' },
  ],
  notes: [],
  related: ['discount-calculator', 'tip-calculator', 'loan-calculator'],
};

const ageTool = {
  id: 'age',
  slug: 'age-calculator',
  name: 'Age Calculator',
  navName: 'Age',
  title: 'Age Calculator: Exact Age in Years, Months and Days',
  metaDescription:
    'Calculate an exact age between two dates in years, months and days, plus total days lived. Handles leap years and end-of-month birthdays.',
  h1: 'Age Calculator',
  lead: 'Get an exact age in years, months and days between any two dates, plus the total number of days.',
  icon: 'calendar',
  keywords: 'age, birthday, date of birth, years old, days lived, leap year',
  fields: [
    {
      id: 'birthDate',
      label: 'Date of birth',
      type: 'date',
      help: 'The date the person was born.',
    },
    {
      id: 'targetDate',
      label: 'Age at date',
      type: 'date',
      help: 'Leave this on today, or pick the date you want the age for.',
      optional: true,
    },
  ],
  submitLabel: 'Calculate age',
  resultTitle: 'Age',
  headlineKey: 'summary',
  explanation: [
    'A calendar age is not a single division. People count age in whole years, then the leftover months, then the leftover days, and the leftovers depend on how long the months in between happen to be. This calculator does that comparison properly: it compares the year, month and day of both dates and borrows days from the previous month when the day number of the target date is smaller than the day of birth.',
    'That borrowing is what keeps February birthdays sensible. Someone born on 31 January reaching 28 February has not yet completed a full month, so the answer reads 0 months and 28 days rather than a rounded month. Leap days are handled the same way, including people born on 29 February, who get their exact count rather than a guess.',
    'The total days figure comes from the calendar dates themselves, not from subtracting clock timestamps, so daylight saving changes cannot shift the answer by a day. Use it for forms, visa and school cut-off checks, anniversary planning, or any place that asks how old someone is on a specific date rather than today.',
  ],
  howTo: [
    { title: 'Pick the date of birth', text: 'Use the date field, which accepts a typed date or the browser picker. Impossible dates such as 30 February are rejected.' },
    { title: 'Choose the date to measure to', text: 'Leave it empty for today, or set a future date to see an age at a deadline, exam date or event.' },
    { title: 'Press Calculate age', text: 'The panel shows years, months and days, the total days lived, and the total whole months.' },
    { title: 'Read the result carefully', text: 'Years, months and days are all whole numbers that add up to the gap between the two dates. The total days figure is the plain day count.' },
  ],
  formulas: [
    { label: 'Calendar age', text: 'years = target.year - birth.year, then adjust months and days, borrowing from the previous month when the day of the month is smaller' },
    { label: 'Total days lived', text: 'days between the two local calendar dates' },
  ],
  example: {
    title: 'Worked example',
    lines: [
      'Born on 1 January 2000, measured on 1 January 2025.',
      'The years match exactly, so the age is 25 years, 0 months and 0 days.',
      'The day count between those two dates is 9132 days, including the leap days of 2000, 2004, 2008, 2012, 2016, 2020 and 2024.',
    ],
  },
  faqs: [
    { q: 'What happens for a 29 February birthday?', a: 'The count is exact rather than rounded to 28 February. Someone born on 29 February 2000 measured on 28 February 2025 is 24 years, 11 months and 30 days, because the full year is only complete on 1 March in a non-leap year.' },
    { q: 'Why not just divide total days by 365?', a: 'Because a year is 365 or 366 days and months run from 28 to 31 days, so a division drifts by weeks over a lifetime. Comparing calendar components is the only way to get the years, months and days a form expects.' },
    { q: 'Which timezone is used?', a: 'The dates you type are read as plain calendar dates in your own timezone. Nothing is converted to UTC, so the answer does not change when clocks move.' },
    { q: 'Can I calculate an age in the future?', a: 'Yes. Set the target date ahead of today to see an age at that date, which is useful for deadlines, cut-off rules and event planning. A target date before the date of birth is rejected.' },
  ],
  notes: [],
  related: ['percentage-calculator', 'salary-calculator', 'word-counter'],
};

const discountTool = {
  id: 'discount',
  slug: 'discount-calculator',
  name: 'Discount Calculator',
  navName: 'Discount',
  title: 'Discount Calculator: Sale Price and Amount Saved',
  metaDescription:
    'Work out the money taken off a price and the price you pay. Enter an original price and a discount percentage to see both figures instantly.',
  h1: 'Discount Calculator',
  lead: 'Turn a percentage off into the exact amount saved and the price you actually pay.',
  icon: 'tag',
  keywords: 'discount, sale, percent off, price, savings, coupon, markdown',
  fields: [
    {
      id: 'originalPrice',
      label: 'Original price',
      type: 'number',
      placeholder: '200',
      step: 'any',
      min: '0',
      inputmode: 'decimal',
      help: 'The price before any discount.',
    },
    {
      id: 'discountPercent',
      label: 'Discount (%)',
      type: 'number',
      placeholder: '25',
      step: 'any',
      min: '0',
      max: '100',
      inputmode: 'decimal',
      help: 'From 0 to 100.',
    },
  ],
  submitLabel: 'Calculate discount',
  resultTitle: 'Sale price',
  headlineKey: 'finalPrice',
  explanation: [
    'A discount is a subtraction disguised as a percentage. The shop takes a share of the original price off, and the share is calculated on that original price. So 25% off a 200 item removes 50 and leaves 150. This calculator shows all three numbers at once: the original price, the amount taken off, and the final price, so a receipt or a price tag is easy to check.',
    'The figure that catches people out is stacking. Two 20% discounts are not 40% off. The second discount applies to the already reduced price, so the real total reduction is 36%, and the order of the two discounts matters only when their percentages differ. If a shop advertises an extra 10% at the till, run the reduced price through the calculator a second time rather than adding the percentages together.',
    'Sales tax is usually charged on the discounted price, not the original one, so in most places the tax comes after this calculation rather than before it. Enter the price without tax, apply the discount, and add tax to the result if you need the final amount out of pocket. Everything here runs in the browser with no data sent anywhere.',
  ],
  howTo: [
    { title: 'Enter the original price', text: 'Use the price before any reduction, without a currency symbol. Any value from zero upward is accepted.' },
    { title: 'Enter the discount', text: 'Type the percentage off, from 0 to 100. A 100% discount gives a final price of zero.' },
    { title: 'Press Calculate discount', text: 'You get the discount amount, the final price and the percentage saved, all from the same inputs.' },
    { title: 'Check stacked offers one at a time', text: 'For an extra discount on top, copy the final price, paste it back as the new original price, and apply the second percentage.' },
  ],
  formulas: [
    { label: 'Discount amount', text: 'discount = original price × discount percentage ÷ 100' },
    { label: 'Final price', text: 'final price = original price − discount' },
  ],
  example: {
    title: 'Worked example',
    lines: [
      'A jacket costs 200 and is advertised at 25% off.',
      '25% of 200 is 50, so the discount is 50 and the final price is 150.',
      'If a further 10% comes off at the till, 10% of 150 is 15, so you pay 135 in total. That is 32.5% off the original 200, not 35%.',
    ],
  },
  faqs: [
    { q: 'Do two discounts add up?', a: 'No. The second percentage applies to the already discounted price, so 20% then 20% is about 36% off, not 40%. Apply them one after another, using the new price as the starting point for the second.' },
    { q: 'Should I include sales tax?', a: 'Enter the price before tax. In most places tax is charged on the discounted price, so apply the discount first and add tax to the final price afterwards.' },
    { q: 'How should I round a sale price?', a: 'Shops usually round to the nearest cent or to a friendly number. This calculator keeps up to six decimals so you can see the exact figure, then round it the way the shop does.' },
    { q: 'What does a 100% discount mean?', a: 'The item is free. The final price is zero and the discount amount equals the original price, which is a useful sanity check on the formula.' },
  ],
  notes: [],
  related: ['percentage-calculator', 'tip-calculator', 'salary-calculator'],
};

const salaryTool = {
  id: 'salary',
  slug: 'salary-calculator',
  name: 'Salary Calculator',
  navName: 'Salary',
  title: 'Salary Calculator: Gross to Net Pay Estimate',
  metaDescription:
    'Estimate take-home pay from a gross salary with a flat tax rate and other deductions. See gross, estimated tax, deductions and net side by side.',
  h1: 'Salary Calculator',
  lead: 'Estimate net pay from a gross salary using a single tax rate and your own deductions.',
  icon: 'wallet',
  keywords: 'salary, pay, net, gross, tax, deductions, take home, income',
  fields: [
    {
      id: 'grossSalary',
      label: 'Gross salary',
      type: 'number',
      placeholder: '4000',
      step: 'any',
      min: '0',
      inputmode: 'decimal',
      help: 'Pay before tax and deductions, for the period you choose.',
    },
    {
      id: 'taxPercent',
      label: 'Tax rate (%)',
      type: 'number',
      placeholder: '0',
      step: 'any',
      min: '0',
      max: '100',
      value: '0',
      inputmode: 'decimal',
      help: 'Optional flat rate. Leave at 0 for no tax.',
      optional: true,
    },
    {
      id: 'otherDeductions',
      label: 'Other deductions',
      type: 'number',
      placeholder: '0',
      step: 'any',
      min: '0',
      value: '0',
      inputmode: 'decimal',
      help: 'Insurance, pension, union fees and similar amounts for the same period.',
      optional: true,
    },
    {
      id: 'period',
      label: 'Pay period',
      type: 'select',
      options: ['Monthly', 'Weekly', 'Hourly', 'Yearly'],
      value: 'Monthly',
      help: 'Labels the amounts. Nothing is converted between periods.',
    },
    {
      id: 'currency',
      label: 'Currency',
      type: 'select',
      options: ['USD', 'EUR', 'GBP', 'EGP', 'SAR', 'AED', 'CAD', 'AUD', 'INR'],
      value: 'USD',
      help: 'Display only, no exchange rates are applied.',
    },
  ],
  submitLabel: 'Calculate net pay',
  resultTitle: 'Net pay',
  headlineKey: 'net',
  explanation: [
    'Gross pay is what an employer agrees to pay. Net pay is what lands in your account after tax and everything else is taken out. This calculator bridges the two with the simplest honest model: one flat percentage for tax, plus a single figure for the other deductions you know about, subtracted from the gross amount.',
    'A flat rate is a deliberate simplification. Real income tax usually works in bands, so the rate on your last unit of income differs from the rate on your first, and many places add social insurance, local tax or pension contributions with their own ceilings. No national rule set is built in here, and the page will not pretend otherwise. If you know the effective total rate from a payslip, enter that as the tax rate and the estimate gets close to the real thing.',
    'The pay period and currency fields only label the numbers. A monthly salary stays monthly, an hourly rate stays hourly, and nothing is annualised behind your back, because a wrong conversion is worse than no conversion. Use the result as a planning figure, then confirm against a payslip or a qualified adviser before making a decision that depends on it.',
  ],
  howTo: [
    { title: 'Enter gross pay', text: 'Type the amount before deductions for the period you are thinking about, such as a monthly salary or an hourly rate.' },
    { title: 'Add a tax rate', text: 'Use the effective rate you expect, or leave it at 0 to see pay with deductions only. Anything from 0 to 100 is accepted.' },
    { title: 'Add other deductions', text: 'Enter the total of the fixed amounts taken out each period, such as pension, insurance or a loan repayment.' },
    { title: 'Choose period and currency', text: 'These set the label and symbol on every figure. Then press Calculate net pay and copy the result if you need it.' },
  ],
  formulas: [
    { label: 'Estimated tax', text: 'tax = gross salary × tax rate ÷ 100' },
    { label: 'Net pay', text: 'net = gross salary − tax − other deductions' },
  ],
  example: {
    title: 'Worked example',
    lines: [
      'A monthly gross salary of 1000 with a 10% tax rate and 50 of other deductions.',
      'Tax is 10% of 1000, which is 100.',
      'Net pay is 1000 − 100 − 50 = 850 for the month.',
    ],
  },
  faqs: [
    { q: 'Does this calculate real income tax?', a: 'No. It applies one flat percentage that you supply. Real tax systems use bands, allowances and separate social contributions, so treat the output as an estimate and check it against a payslip or a tax professional.' },
    { q: 'Why does the period field not convert anything?', a: 'Converting hourly to monthly needs an assumption about hours worked, and yearly figures need a month count. Rather than invent those numbers, the tool labels the figures with the period you pick and leaves conversions to you.' },
    { q: 'What if deductions exceed the salary?', a: 'The calculation stops with a message instead of showing a negative net figure, because a net below zero almost always means a typo in one of the inputs.' },
    { q: 'Are exchange rates applied to the currency?', a: 'No. The currency choice only changes the symbol and number format. Amounts are never converted.' },
  ],
  notes: [
    'This is an estimate, not tax advice. It does not apply any country tax rules, bands or social insurance rates.',
  ],
  related: ['percentage-calculator', 'loan-calculator', 'discount-calculator'],
};

const tipTool = {
  id: 'tip',
  slug: 'tip-calculator',
  name: 'Tip Calculator',
  navName: 'Tip',
  title: 'Tip Calculator: Tip Amount and Split per Person',
  metaDescription:
    'Work out the tip, the total bill and the amount each person pays. Enter a bill, a tip percentage and the number of people at the table.',
  h1: 'Tip Calculator',
  lead: 'Get the tip, the total and a fair share for everyone at the table.',
  icon: 'receipt',
  keywords: 'tip, gratuity, restaurant, bill, split, share, service',
  fields: [
    {
      id: 'billAmount',
      label: 'Bill amount',
      type: 'number',
      placeholder: '100',
      step: 'any',
      min: '0',
      inputmode: 'decimal',
      help: 'The bill before the tip.',
    },
    {
      id: 'tipPercent',
      label: 'Tip (%)',
      type: 'number',
      placeholder: '15',
      step: 'any',
      min: '0',
      max: '100',
      value: '15',
      inputmode: 'decimal',
      help: 'From 0 to 100.',
    },
    {
      id: 'people',
      label: 'People',
      type: 'number',
      placeholder: '2',
      step: '1',
      min: '1',
      value: '1',
      inputmode: 'numeric',
      help: 'Whole number of people sharing the bill.',
    },
  ],
  submitLabel: 'Calculate tip',
  resultTitle: 'Per person',
  headlineKey: 'perPerson',
  explanation: [
    'Tipping is arithmetic with a social layer on top. The bill is the base, the tip percentage is applied to it, and the two together are divided by the number of people paying. This calculator gives all four figures: the tip, the total, each person share of the total, and each person share of the tip alone, which is handy when one person covers the tip and the rest split the food.',
    'Whether the tip is calculated on the bill before or after tax is a local convention, and practices differ between cities and countries. Enter whichever figure the people at the table consider fair, and note what you used so nobody has to redo the sum. Some restaurants add a service charge for larger groups, in which case the bill you enter should be the amount before that charge is applied twice.',
    'Splitting evenly is the easy case. When people ordered very different things, splitting the total by head can feel unfair, and a common compromise is to split the food by what each person ordered and the tip evenly. The per-person tip figure is there to make that second version quick to work out.',
  ],
  howTo: [
    { title: 'Enter the bill', text: 'Use the amount before the tip, without a currency symbol.' },
    { title: 'Set the tip percentage', text: 'Type any rate from 0 to 100. The default is 15%, which is a common starting point rather than a rule.' },
    { title: 'Enter how many people are paying', text: 'A whole number of one or more. Use the number of people sharing the bill, not the number at the table, if someone is not paying.' },
    { title: 'Press Calculate tip', text: 'The panel shows the tip, the total and the per-person amounts, ready to copy or read out.' },
  ],
  formulas: [
    { label: 'Tip', text: 'tip = bill × tip percentage ÷ 100' },
    { label: 'Total', text: 'total = bill + tip' },
    { label: 'Per person', text: 'per person = total ÷ number of people' },
  ],
  example: {
    title: 'Worked example',
    lines: [
      'A bill of 100 split between two people with a 10% tip.',
      'The tip is 10, so the total is 110.',
      'Each person pays 55, of which 5 is their share of the tip.',
    ],
  },
  faqs: [
    { q: 'Should the tip be on the bill before or after tax?', a: 'Conventions vary by country and city. Tipping on the pre-tax amount is common where tax is high, and tipping on the total is common elsewhere. Enter the base you and the table agree on.' },
    { q: 'How do I round the per-person amount?', a: 'Most groups round up to a convenient note or coin. The exact figure is shown to six decimals so you can see what the rounding costs before you decide.' },
    { q: 'What about a service charge already on the bill?', a: 'If a service charge is included, enter the bill without it and set the tip to reflect what you want to add. Charging a percentage on top of an included service charge means paying twice.' },
    { q: 'Can I split between more than two people?', a: 'Yes, any whole number from 1 to 10000. The split is always even, so uneven orders need the per-person tip figure plus a manual split of the food.' },
  ],
  notes: [],
  related: ['percentage-calculator', 'discount-calculator', 'salary-calculator'],
};

const wordCounterTool = {
  id: 'wordCounter',
  slug: 'word-counter',
  name: 'Word Counter',
  navName: 'Word count',
  title: 'Word Counter: Words, Characters and Reading Time',
  metaDescription:
    'Count words, characters, sentences and paragraphs as you type, with an estimated reading time. Works offline in your browser.',
  h1: 'Word Counter',
  lead: 'Paste any text to count words, characters, sentences and paragraphs as you type.',
  icon: 'text',
  keywords: 'word count, characters, letters, sentences, paragraphs, reading time, essay, essay limit',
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
    'A word count is a simple idea with a few honest edge cases. Words are counted by splitting on whitespace, so a hyphenated word counts once and so does a number. Characters are counted as you see them, which means an emoji or an accented letter counts as one character rather than the two storage units some systems use. Characters without spaces removes every space, tab and line break, which is the figure word processors and translation quotes usually want.',
    'Sentences follow one clear rule: a sentence ends at a run of full stops, exclamation marks, question marks or the Arabic question mark, followed by a space or the end of the text. Text with no end punctuation therefore reports zero sentences, even when it reads as a sentence. That rule is stated here rather than hidden, so you can tell whether the figure matches what you are measuring.',
    'Paragraphs are counted by splitting on blank lines, which is how most editors and submission forms define them. Reading time assumes 200 words per minute, a common middle figure for adult silent reading, and never reports less than one minute for non-empty text. Use the counts for essays with a word limit, meta descriptions, product copy, subtitles, translation pricing or a quick check before publishing.',
  ],
  howTo: [
    { title: 'Paste or type your text', text: 'Use the box below. Counts update as you type, so there is no need to press a button.' },
    { title: 'Read the counts', text: 'Words, characters with and without spaces, sentences, paragraphs and reading time all come from the same text.' },
    { title: 'Compare against your limit', text: 'Check the words figure against the limit you are writing for, or the characters figure against a field that counts characters.' },
    { title: 'Clear and start again', text: 'Reset empties the box. Nothing was stored, so there is no draft to delete anywhere else.' },
  ],
  formulas: [
    { label: 'Words', text: 'split the trimmed text on runs of whitespace' },
    { label: 'Characters', text: 'count code points, including spaces and punctuation' },
    { label: 'Sentences', text: 'count runs of . ! ? ؟ that end at whitespace or the end of the text' },
    { label: 'Reading time', text: 'ceiling of words ÷ 200, with a minimum of one minute' },
  ],
  example: {
    title: 'Worked example',
    lines: [
      'The text "Hello world" has two words and eleven characters, one of which is a space.',
      'It has no end punctuation, so the sentence count is zero under the rule above.',
      'Four hundred and one words would show a reading time of three minutes, because 401 ÷ 200 is 2.005 and rounds up.',
    ],
  },
  faqs: [
    { q: 'Why does my text show zero sentences?', a: 'Sentences are counted from end punctuation only. A line without a full stop, question mark or exclamation mark reads as zero sentences, which is the same rule most counters use.' },
    { q: 'How are emoji and accented letters counted?', a: 'Each visible character counts as one, so an emoji counts once even though it takes two units of storage. This matches what a reader sees rather than what a file contains.' },
    { q: 'Is my text uploaded anywhere?', a: 'No. The counting happens in your browser and the text is never sent to a server, saved in a cookie, or kept after you close the page.' },
    { q: 'How accurate is the reading time?', a: 'It is an estimate at 200 words per minute. Dense technical text reads slower and a script reads faster, so treat the figure as a planning aid rather than a promise.' },
  ],
  notes: [],
  related: ['percentage-calculator', 'age-calculator', 'salary-calculator'],
};

const loanTool = {
  id: 'loan',
  slug: 'loan-calculator',
  name: 'Loan Calculator',
  navName: 'Loan',
  title: 'Loan Calculator: Monthly Payment, Total Interest',
  metaDescription:
    'Calculate the monthly payment, total repayment and total interest on a fixed-rate loan, with a year-by-year breakdown of the balance.',
  h1: 'Loan Calculator',
  lead: 'See the monthly payment and the real cost of a fixed-rate loan before you sign.',
  icon: 'bank',
  keywords: 'loan, mortgage, car loan, monthly payment, interest, amortisation, finance',
  fields: [
    {
      id: 'principal',
      label: 'Loan amount',
      type: 'number',
      placeholder: '12000',
      step: 'any',
      min: '0',
      inputmode: 'decimal',
      help: 'The amount borrowed, before interest.',
    },
    {
      id: 'annualRate',
      label: 'Annual interest rate (%)',
      type: 'number',
      placeholder: '12',
      step: 'any',
      min: '0',
      max: '100',
      value: '12',
      inputmode: 'decimal',
      help: 'The yearly rate on the balance. Use 0 for an interest-free loan.',
    },
    {
      id: 'years',
      label: 'Term (years)',
      type: 'number',
      placeholder: '1',
      step: '1',
      min: '1',
      max: '50',
      value: '1',
      inputmode: 'numeric',
      help: 'Whole years, from 1 to 50.',
    },
  ],
  submitLabel: 'Calculate loan',
  resultTitle: 'Monthly payment',
  headlineKey: 'monthlyPayment',
  explanation: [
    'A fixed-rate loan with equal payments works by charging interest on whatever balance is left, then using the rest of the payment to reduce that balance. Early payments are mostly interest because the balance is large; later payments are mostly principal. The standard formula solves for the payment that clears the balance exactly after the last month, which is why a loan with any interest costs more in total than the amount borrowed.',
    'This calculator uses the textbook amortisation formula with a constant monthly rate, and it shows the monthly payment, the total repaid over the term and the total interest. A year-by-year table breaks the same numbers down so you can see how much of each year goes to interest and how quickly the balance falls. That table is often the most useful part: it shows why paying a little extra early saves more than paying the same amount later.',
    'What the calculation leaves out matters too. Arrangement fees, insurance, late payment charges and any rate that changes during the term are all outside it, and so is the effect of making overpayments. Treat the output as a clean model of the loan itself, then ask the lender for the total cost of credit, which is the figure that includes the fees this page cannot see.',
  ],
  howTo: [
    { title: 'Enter the amount borrowed', text: 'Use the principal, not the total you expect to repay. Any positive amount is accepted.' },
    { title: 'Add the annual rate', text: 'Type the yearly interest rate as a percentage. Enter 0 to model an interest-free loan.' },
    { title: 'Set the term in whole years', text: 'From 1 to 50 years. The tool converts it to months internally, so a 3 year term means 36 payments.' },
    { title: 'Press Calculate loan', text: 'You get the monthly payment, the total repayment and the total interest, plus a year-by-year table of the balance.' },
  ],
  formulas: [
    { label: 'Monthly rate', text: 'r = annual rate ÷ 1200' },
    { label: 'Number of payments', text: 'n = years × 12' },
    { label: 'Monthly payment', text: 'payment = principal × r ÷ (1 − (1 + r) to the power of −n), and payment = principal ÷ n when the rate is 0' },
    { label: 'Total interest', text: 'total interest = payment × n − principal' },
  ],
  example: {
    title: 'Worked example',
    lines: [
      'A 12000 loan over one year at 0% costs 1000 a month, with no interest at all.',
      'The same 12000 at 12% a year costs about 1066.19 a month, which is 12794.28 over the year.',
      'The difference, about 794.28, is the total interest on the loan.',
    ],
  },
  faqs: [
    { q: 'What does amortisation mean?', a: 'It is the schedule that splits each payment into interest and principal. Interest is charged on the remaining balance, so the principal portion grows over the term while the payment stays the same.' },
    { q: 'Are fees or insurance included?', a: 'No. Only the principal, the annual rate and the term are modelled. Arrangement fees, insurance and penalties are separate costs, and the total cost of credit from the lender is the figure that includes them.' },
    { q: 'Why is the monthly payment not just the loan divided by the months?', a: 'That would be true only at 0% interest. With interest, the lender charges on the outstanding balance every month, so the payment has to be higher to clear the loan within the term.' },
    { q: 'Can I model a variable rate?', a: 'Not directly. The tool assumes one fixed rate for the whole term. For a rate that changes, run the calculation again at each new rate for the remaining balance and term.' },
  ],
  notes: [
    'Assumes a fixed interest rate and equal monthly payments. Bank fees, insurance and early repayment rules are not included.',
  ],
  related: ['salary-calculator', 'percentage-calculator', 'discount-calculator'],
};

export const TOOLS = [
  percentageTool,
  ageTool,
  discountTool,
  salaryTool,
  tipTool,
  wordCounterTool,
  loanTool,
];

export const TOOL_BY_SLUG = Object.fromEntries(TOOLS.map((tool) => [tool.slug, tool]));
