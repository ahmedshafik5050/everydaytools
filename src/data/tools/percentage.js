export const percentageTool = {
  id: 'percentage',
  slug: 'percentage-calculator',
  name: 'Percentage Calculator',
  navName: 'Percentage',
  title: 'Percentage Calculator: Find X Percent of a Number',
  metaDescription:
    'Type a number and a percentage to get the exact part it represents, with the formula, three worked examples and the base error behind most wrong answers.',
  h1: 'Percentage Calculator',
  lead: 'Enter a value and a percentage to get the exact part that percentage represents.',
  icon: 'percent',
  keywords: 'percent, percentage, of, part, rate, increase, tax, commission',
  calculatorHeading: 'Work out a percentage of a number',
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
    'A percentage is a share counted in hundredths, so 20 percent of 250 is 20 hundredths of 250. Two hundred and fifty holds two and a half hundreds, and 20 out of every hundred of that comes to 50. The same arithmetic covers a 20% deposit, a 20% sales tax and a 20% commission, because the percentage simply scales whatever base you hand it.',
    'Most wrong percentage answers come from the wrong base rather than wrong arithmetic. Ten percent of a small total is not ten percent of a large one, and a price that rises 10% and then falls 10% does not land back where it started, because the fall is measured on the bigger number. The form keeps the base in its own field, so the number the percentage is being taken from stays visible while you type.',
    'The result keeps up to six decimal places, which leaves a fraction of a cent on screen instead of burying it in a rounded figure. Round the number yourself to the cents or the units you actually use. The sum runs inside the page, so a price, a salary or a score you type is never sent anywhere.',
  ],
  howTo: [
    {
      title: 'Type the base number',
      text: 'Enter the amount the percentage is taken from: a price, a total score, a salary or a bill. Zero is allowed. Negative numbers are not, because a negative base turns the question into a sign problem this tool does not answer.',
    },
    {
      title: 'Type the percentage',
      text: 'Write 20 for twenty percent, without the sign. Values above 100 are allowed, so 150 means one and a half times the base.',
    },
    {
      title: 'Press Calculate percentage',
      text: 'The panel repeats both inputs next to the answer, so a mistyped digit is easy to catch before you use the figure.',
    },
    {
      title: 'Copy the result or start again',
      text: 'Copy result puts the figure on the clipboard. Reset clears both fields and hides the panel.',
    },
  ],
  formulas: [{ label: 'Percentage of a value', text: 'part = value × percentage ÷ 100' }],
  variables: [
    { symbol: 'value', meaning: 'the base amount the percentage is taken from' },
    { symbol: 'percentage', meaning: 'the share, counted in hundredths, so 20 means 20 for every 100 of the value' },
    { symbol: 'part', meaning: 'the answer: that share of the base, in the same units as the value' },
  ],
  examples: [
    {
      title: 'A 20% deposit on 250',
      lines: [
        'You are putting down 20% on something that costs 250.',
        '20 × 250 = 5,000, and 5,000 ÷ 100 = 50. The deposit is 50 and the balance left to pay is 200.',
        'Multiplying 250 by 0.2 gives the same 50, which is the shortcut worth remembering once the formula makes sense.',
      ],
    },
    {
      title: 'A 7.5% pay rise on 1,200',
      lines: [
        'A monthly salary of 1,200 goes up by 7.5%.',
        '7.5 × 1,200 = 9,000, and 9,000 ÷ 100 = 90. The rise is 90 a month, taking the salary to 1,290.',
        'Over a full year the same percentage is worth 1,080, because 7.5% of 14,400 is 1,080.',
      ],
    },
    {
      title: 'The case that surprises people: up 10%, then down 10%',
      lines: [
        'Start at 250. A 10% rise adds 25, which gives 275.',
        'A 10% fall on 275 removes 27.50, not 25, and leaves 247.50.',
        'You finish 2.50 below the start, about 1% down, because the second percentage was taken from the larger number. This is why a pay rise followed by an equal pay cut always leaves you worse off.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Why is 50% of 80 the same as 80% of 50?',
      a: 'Both are 0.5 × 80 and 0.8 × 50, and multiplication does not care which order the two numbers arrive in. Swapping them is a useful trick: 4% of 75 is easier to work out as 75% of 4, which is 3.',
    },
    {
      q: 'How do I find what percentage one number is of another?',
      a: 'Divide the part by the whole and multiply by 100. If 30 people out of 240 answered yes, 30 ÷ 240 = 0.125, so 12.5% said yes. This calculator works the other way round, from a percentage to a part, so do that division separately when the percentage is what you are missing.',
    },
    {
      q: 'Why did a 10% raise and a 10% cut not cancel out?',
      a: 'The raise is 10% of the old salary and the cut is 10% of the new, larger one. On 2,000 a month the raise adds 200, giving 2,200, and the cut then removes 220, leaving 1,980. The gap is always the square of the rate: 10% leaves you 1% down, and 20% leaves you 4% down.',
    },
    {
      q: 'Can I enter a percentage above 100?',
      a: 'Yes, up to 100,000. A value of 150 on a base of 40 gives 60, which is how you handle growth such as 150% of a target or a 250% markup. The cap exists only to stop a stray keystroke producing an absurd number.',
    },
    {
      q: 'How do I add a percentage to a price in one step?',
      a: 'Multiply by 1 plus the rate over 100. To add 18% to 850, multiply by 1.18 and get 1,003. Doing it that way avoids the common slip of calculating the tax, then adding it to the wrong figure. To take the same 18% off instead, multiply by 0.82.',
    },
    {
      q: 'What is the difference between a percentage and a percentage point?',
      a: 'A change from 4% to 6% is two percentage points, but it is also a 50% increase in the rate itself, because 2 is half of 4. News reports mix the two constantly. If a rate moves, say which measure you mean, since the same change sounds small one way and large the other.',
    },
  ],
  notes: [],
  related: ['discount-calculator', 'tip-calculator', 'loan-calculator'],
  seeAlso: [
    {
      slug: 'discount-calculator',
      before: 'When the percentage is coming off a price, ',
      link: 'the discount calculator',
      after: ' turns it into the money saved and the amount you actually pay.',
    },
    {
      slug: 'tip-calculator',
      before: 'To add a rate to a bill instead of taking one away, ',
      link: 'the tip calculator',
      after: ' adds the percentage and splits the total between the people paying.',
    },
    {
      slug: 'home',
      before: '',
      link: 'All seven calculators',
      after: ' are listed on the home page, each with a line on what it answers.',
    },
  ],
};
