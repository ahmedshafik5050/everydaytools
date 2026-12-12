export const tipTool = {
  id: 'tip',
  slug: 'tip-calculator',
  name: 'Tip Calculator',
  navName: 'Tip',
  title: 'Tip Calculator: Before or After Tax, Tip and Split',
  metaDescription:
    'Work out the tip on the bill before or after tax, the total and each person\'s share. Enter the tax once and compare both bases side by side.',
  h1: 'Tip Calculator',
  lead: 'Tip before or after tax, the total, and a fair share for everyone at the table.',
  icon: 'receipt',
  keywords: 'tip, gratuity, restaurant, bill, tax, split, share, service',
  calculatorHeading: 'Work out a tip before or after tax',
  fields: [
    {
      id: 'billAmount',
      label: 'Bill before tax',
      type: 'number',
      placeholder: '100',
      step: 'any',
      min: '0',
      inputmode: 'decimal',
      help: 'The food and drink, without the tax and without the tip, to the cent.',
    },
    {
      id: 'taxAmount',
      label: 'Tax (optional)',
      type: 'number',
      placeholder: '10',
      step: 'any',
      min: '0',
      inputmode: 'decimal',
      optional: true,
      help: 'The tax line from the receipt, to the cent. Leave it empty when the bill has no tax.',
    },
    {
      id: 'tipBasis',
      label: 'Tip on',
      type: 'select',
      value: 'before-tax',
      options: [
        { value: 'before-tax', label: 'Bill before tax' },
        { value: 'after-tax', label: 'Bill plus tax' },
      ],
      help: 'Whether the percentage applies to the bill alone or to the bill plus tax.',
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
    'The arithmetic of a tip is short: a percentage of a bill, added on, then divided by the number of people paying. The social part is longer, because a percentage only means something once the table agrees what it applies to. This calculator takes the bill before tax, the tax line from the receipt and a choice between tipping on the bill alone or on the bill plus tax, then shows the tax, the tip, the total and each person\'s share. Change any field or the choice and the figures change with it.',
    'The gap between the two bases is real money on a large bill. A meal that costs 120 before tax, with tax of 12, comes to 132. An 18% tip on the food is 21.60, and the same 18% on the taxed total is 23.76, so the choice costs 2.16 for identical service. On a table of 400 the same slip is more than 7. Neither approach is wrong, but the table should agree on which one it is using before the card comes out.',
    'Splitting by head is the easy case and the fairest one only when people ordered roughly the same. When one person had the steak and another had soup, most groups split the food by what each person ordered and the tip evenly. The per-person tip figure is there for exactly that: add each person\'s own food to their share of the tip. Money is rounded to the cent, and when the total does not divide evenly the panel says how many people pay the extra cent, so the shares add up to the total instead of a cent short.',
  ],
  howTo: [
    {
      title: 'Enter the bill',
      text: 'Type the amount before tax and before the tip, the way the receipt lists the food and drink. Amounts go to the cent and up to 1,000,000: a figure with three decimal places, such as 1.005, is refused rather than quietly rounded.',
    },
    {
      title: 'Add the tax',
      text: 'Copy the tax line from the receipt. Leave the field empty when the bill carries no tax, and the two tip bases give the same answer.',
    },
    {
      title: 'Choose the tip base',
      text: 'Pick whether the percentage applies to the bill alone or to the bill plus tax. The figures update as soon as the choice changes.',
    },
    {
      title: 'Set the tip percentage',
      text: 'The default of 15% is a starting point, not a rule. Type any rate from 0 to 100, including rates like 12.5 for a local convention.',
    },
    {
      title: 'Enter the number of people paying',
      text: 'Use the number splitting the bill, which is not always the number at the table. Whole numbers only, from 1 to 10,000.',
    },
    {
      title: 'Read the figures',
      text: 'The tax, the tip, the total and each person\'s share. When the total does not divide evenly, the note under the result says who pays the extra cent, so round up to a convenient note or coin from there.',
    },
  ],
  formulas: [
    { label: 'Tip base', text: 'tip base = bill, or bill + tax when you tip after tax' },
    { label: 'Tip', text: 'tip = tip base × tip percentage ÷ 100, rounded to the cent' },
    { label: 'Total', text: 'total = bill + tax + tip' },
    { label: 'Per person', text: 'per person = total ÷ number of people, to the cent' },
    { label: 'Tip share per person', text: 'tip per person = tip ÷ number of people' },
  ],
  variables: [
    { symbol: 'bill', meaning: 'the amount before tax and before the tip, as the receipt lists the food and drink' },
    { symbol: 'tax', meaning: 'the tax line from the receipt, which is zero when the bill has none' },
    { symbol: 'tip percentage', meaning: 'the rate the table agrees on, applied to whichever base you chose' },
    { symbol: 'people', meaning: 'how many people are paying, which can be fewer than the number seated' },
    { symbol: 'per person', meaning: 'each payer\'s share of the bill, the tax and the tip, counted to the cent' },
  ],
  examples: [
    {
      title: 'A simple split between two',
      lines: [
        'A bill of 100 with a 10% tip, split two ways.',
        'The tip is 10.00, so the total is 110.00 and each person pays 55.00, of which 5.00 is their share of the tip.',
        'Rounded up to a round note, most people would leave 60 each, which is a 20% tip rather than 10%.',
      ],
    },
    {
      title: 'The case that surprises people: tipping on the taxed total',
      lines: [
        'A meal costs 120 before tax and the tax is 12, so the receipt shows 132.',
        'With the tip on the bill before tax, 18% of 120 is 21.60 and the total is 153.60.',
        'With the tip on the bill plus tax, 18% of 132 is 23.76 and the total is 155.76, which is 2.16 more for the same meal. On a bill of 400 the same slip is 7.20.',
      ],
    },
    {
      title: 'A bill whose shares do not divide evenly',
      lines: [
        'A bill of 100 with a 15% tip, split three ways.',
        'The tip is 15.00 and the total is 115.00. Divided by three, that is 38.33 each with one cent left over, so one person pays 38.34 and the other two pay 38.33.',
        'Three payments of 38.33 would come to 114.99, which is the cent this calculator puts back on the table.',
      ],
    },
    {
      title: 'An awkward bill, three ways',
      lines: [
        'A bill of 87.40 with an 18% tip, split three ways.',
        'The tip is 15.73, so the total is 103.13 and the shares are two at 34.38 and one at 34.37.',
        'Rounded up to 35 each, the table leaves 1.87 more than the exact tip, which is worth knowing before the card goes down.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Should I tip on the bill before or after tax?',
      a: 'Conventions differ by country and even by city, so there is no universal answer. Tipping on the pre-tax amount is common where sales tax is high, because the tax is not service. The important thing is that everyone at the table uses the same base, since 18% of a taxed total is meaningfully more than 18% of the food. Enter the same bill and tax twice, once for each base, and the difference is on the screen.',
    },
    {
      q: 'What if the bill already includes a service charge?',
      a: 'Enter the bill without the service charge, then decide whether to add anything on top. Charging a percentage on a total that already contains a service charge means paying a tip on a tip. On a large table the extra is easy to miss.',
    },
    {
      q: 'How do I handle a bill where people ordered very differently?',
      a: 'Split the food by what each person ordered and the tip evenly. Use the per-person tip figure from this page, add each diner\'s own items, and the total is fair without a spreadsheet. Splitting the whole total by head is quicker but quietly subsidises the person who ordered the expensive dish.',
    },
    {
      q: 'How much should I round the per-person amount?',
      a: 'Round to the smallest note or coin that is easy to leave. On a card payment the exact figure is fine, and on cash most people round up. The panel already splits the total to the cent and tells you how many people pay one cent more, so the shares add up to the total rather than a cent short. Amounts finer than a cent are refused with a message instead of being rounded behind your back, so what you typed is what the figures are built from.',
    },
    {
      q: 'Can the tip percentage be 0, or more than 100?',
      a: 'Zero is allowed, which is what you want when service is already included and you are only splitting the bill. The field stops at 100 because a tip larger than the bill itself is almost always a mistyped digit rather than an intention.',
    },
    {
      q: 'Why does the number of people have to be a whole number?',
      a: 'A share belongs to a person, so 2.5 people has no meaning for splitting a bill. If someone is paying half a share, split between the number of full shares instead and adjust that one person\'s contribution by hand. Fractions of a person are a common cause of confusing results in other tip apps.',
    },
  ],
  notes: [],
  related: ['percentage-calculator', 'discount-calculator', 'salary-calculator'],
  seeAlso: [
    {
      slug: 'percentage-calculator',
      before: 'If the tip is only part of the sum you need, ',
      link: 'the percentage calculator',
      after: ' handles a plain rate on any number, including rates above 100.',
    },
    {
      slug: 'discount-calculator',
      before: 'For a percentage coming off a bill instead of going on, ',
      link: 'the discount calculator',
      after: ' shows the saving and the price after the reduction.',
    },
    {
      slug: 'home',
      before: 'Every tool on the site is listed on ',
      link: 'the EverydayTools home page',
      after: ', with a one-line description of each.',
    },
  ],
};
