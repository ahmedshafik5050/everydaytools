export const tipTool = {
  id: 'tip',
  slug: 'tip-calculator',
  name: 'Tip Calculator',
  navName: 'Tip',
  title: 'Tip Calculator: Tip, Total and Split per Person',
  metaDescription:
    'Work out the tip, the total and what each person pays from a bill, a percentage and a headcount. Includes the pre-tax versus post-tax difference.',
  h1: 'Tip Calculator',
  lead: 'Get the tip, the total and a fair share for everyone at the table.',
  icon: 'receipt',
  keywords: 'tip, gratuity, restaurant, bill, split, share, service',
  calculatorHeading: 'Work out a tip and split it',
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
    'The arithmetic of a tip is short: a percentage of the bill, added on, then divided by the number of people paying. The social part is longer. Whether the percentage applies to the bill before or after tax, whether a service charge is already included, and who is paying for whom all change the answer, and the panel gives you four figures so the table can settle it without arguing about a calculator.',
    'The difference between pre-tax and post-tax tipping is real money on a large bill. If tax is 10% and you tip 18% on the taxed total instead of the food, you tip 18% of 132 rather than 18% of 120, which is 2.16 more on that bill. Neither approach is wrong, but the table should agree on which one it is using before the card comes out.',
    'Splitting by head is the easy case and the fairest one only when people ordered roughly the same. When one person had the steak and another had soup, most groups split the food by what each person ordered and the tip evenly. The per-person tip figure is there for exactly that: add each person\'s own food to their share of the tip.',
  ],
  howTo: [
    {
      title: 'Enter the bill',
      text: 'Type the amount before the tip. Decide first whether that figure includes tax or not, and stay consistent with the percentage you choose.',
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
      title: 'Read the four figures',
      text: 'The tip, the total, each person\'s share of the total and each person\'s share of the tip. Round up to a convenient note or coin if that is the local habit.',
    },
  ],
  formulas: [
    { label: 'Tip', text: 'tip = bill × tip percentage ÷ 100' },
    { label: 'Total', text: 'total = bill + tip' },
    { label: 'Per person', text: 'per person = total ÷ number of people' },
    { label: 'Tip share per person', text: 'tip per person = tip ÷ number of people' },
  ],
  variables: [
    { symbol: 'bill', meaning: 'the amount before the tip, either with or without tax depending on the local habit, as long as you say which' },
    { symbol: 'tip percentage', meaning: 'the rate the table agrees on, applied to the bill' },
    { symbol: 'people', meaning: 'how many people are paying, which can be fewer than the number seated' },
    { symbol: 'per person', meaning: 'each payer\'s share of the bill plus the tip, before any rounding up' },
  ],
  examples: [
    {
      title: 'A simple split between two',
      lines: [
        'A bill of 100 with a 10% tip, split two ways.',
        'The tip is 10, so the total is 110 and each person pays 55, of which 5 is their share of the tip.',
        'Rounded up to a round note, most people would leave 60 each, which is a 20% tip rather than 10%.',
      ],
    },
    {
      title: 'An awkward bill, three ways',
      lines: [
        'A bill of 87.40 with an 18% tip, split three ways.',
        'The tip is 15.732 and the total is 103.132, so each person owes 34.377333 before rounding.',
        'That is 34.38 each to the cent, or 35 each if the table rounds up, which adds 1.868 to the tip in total.',
      ],
    },
    {
      title: 'The case that surprises people: tipping on the taxed total',
      lines: [
        'A meal costs 120 before tax, tax is 10%, so the receipt shows 132.',
        'An 18% tip on the pre-tax food is 21.60. An 18% tip on the taxed total is 23.76.',
        'The difference is 2.16 for the same percentage, which is exactly 18% of the 12 of tax. On a bill of 400 the same slip costs over 7.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Should I tip on the bill before or after tax?',
      a: 'Conventions differ by country and even by city, so there is no universal answer. Tipping on the pre-tax amount is common where sales tax is high, because the tax is not service. The important thing is that everyone at the table uses the same base, since 18% of a taxed total is meaningfully more than 18% of the food.',
    },
    {
      q: 'What if the bill already includes a service charge?',
      a: 'Enter the bill without the service charge, then decide whether to add anything on top. Charging a percentage on a total that already contains a service charge means paying a tip on a tip. For groups of six or more this is the most common way people overpay without noticing.',
    },
    {
      q: 'How do I handle a bill where people ordered very differently?',
      a: 'Split the food by what each person ordered and the tip evenly. Use the per-person tip figure from this page, add each diner\'s own items, and the total is fair without a spreadsheet. Splitting the whole total by head is quicker but quietly subsidises the person who ordered the expensive dish.',
    },
    {
      q: 'How much should I round the per-person amount?',
      a: 'Round to the smallest note or coin that is easy to leave. On a card payment the exact figure is fine, and on cash most people round up. The calculator shows six decimals so you can see what the rounding costs before choosing, rather than discovering it afterwards.',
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
