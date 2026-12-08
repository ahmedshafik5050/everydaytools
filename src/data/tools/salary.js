export const salaryTool = {
  id: 'salary',
  slug: 'salary-calculator',
  name: 'Salary Calculator',
  navName: 'Salary',
  title: 'Salary Calculator: Gross to Net Take-Home Pay',
  metaDescription:
    'Estimate take-home pay from a gross figure with one flat tax rate and your own deductions. See tax, deductions and net pay side by side, with examples.',
  h1: 'Salary Calculator',
  lead: 'Estimate net pay from a gross salary using a single tax rate and your own deductions.',
  icon: 'wallet',
  keywords: 'salary, pay, net, gross, tax, deductions, take home, income',
  calculatorHeading: 'Estimate take-home pay',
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
    'Gross pay is the number in a contract. Net pay is the number that reaches a bank account, after tax and every other deduction. This tool bridges the two with the simplest model that is still honest: one flat percentage for tax, plus a single figure for the deductions you already know about, both taken from the gross amount for the same pay period.',
    'A flat rate is a deliberate simplification, and the page will not pretend otherwise. Real income tax usually runs in bands, so the rate on the last slice of income differs from the rate on the first, and social insurance often has its own ceiling. No country rule set is built in. If you know the effective rate from a payslip, meaning total tax divided by gross, enter that and the estimate lands close to reality.',
    'The pay period and currency fields only change the labels. A monthly figure stays monthly and an hourly rate stays hourly, because converting between them needs an assumption about hours and weeks that this page refuses to invent. Treat the result as a planning figure, then check it against a payslip before committing to rent, a loan or a savings plan.',
  ],
  howTo: [
    {
      title: 'Enter gross pay for one period',
      text: 'Type the amount before deductions for a single period: one month, one week, one hour or one year. Do not mix, such as a monthly salary with a yearly deduction.',
    },
    {
      title: 'Set the tax rate you expect',
      text: 'Use the effective rate from a payslip if you have one, or an estimate. Leave it at 0 to see the effect of deductions alone. The field accepts anything from 0 to 100.',
    },
    {
      title: 'Add the other deductions',
      text: 'Total the fixed amounts taken out each period: pension, medical insurance, union subscription, a repayment. Leave it empty or at 0 when there are none.',
    },
    {
      title: 'Pick the period and currency, then calculate',
      text: 'These two fields label the result and add the currency symbol. Press Calculate net pay to see gross, tax, deductions and net together.',
    },
  ],
  formulas: [
    { label: 'Estimated tax', text: 'tax = gross salary × tax rate ÷ 100' },
    { label: 'Net pay', text: 'net = gross salary − tax − other deductions' },
    { label: 'Effective rate check', text: 'effective rate = tax paid ÷ gross salary × 100' },
  ],
  variables: [
    { symbol: 'gross salary', meaning: 'pay for one period, before anything is taken out' },
    { symbol: 'tax rate', meaning: 'a single percentage applied to the whole gross figure, not a banded schedule' },
    { symbol: 'other deductions', meaning: 'the total of the fixed amounts removed each period, in the same currency and period as the gross figure' },
    { symbol: 'net pay', meaning: 'what is left, and what a budget should be built on' },
  ],
  examples: [
    {
      title: 'A monthly salary with tax and a pension',
      lines: [
        'Gross 1,000 a month, tax at 10%, deductions of 50.',
        'Tax is 100, so the net figure is 1,000 − 100 − 50 = 850 for the month.',
        'Over a year that is 10,200 in hand against 12,000 gross, which is an effective total deduction of 15%.',
      ],
    },
    {
      title: 'Two different routes to the same net',
      lines: [
        'Person A earns 4,000 with a 25% tax rate and no deductions: tax 1,000, net 3,000.',
        'Person B earns the same 4,000 with a 15% tax rate and 400 of deductions: tax 600, net 3,000.',
        'The take-home pay is identical, which is the point of entering deductions separately: a high tax rate and a large deduction can cost exactly the same, and the payslip alone will not show you that.',
      ],
    },
    {
      title: 'The case that surprises people: what a raise is really worth',
      lines: [
        'A 4,000 salary rises 5% to 4,200, an extra 200 gross a month.',
        'At a 20% tax rate the extra tax is 40, so the raise is worth 160 in hand, not 200.',
        'The net pay moves from 3,200 to 3,360. Any raise is worth its gross amount minus the rate you actually pay, which is why a promised percentage is smaller than it sounds once tax is taken out.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Will this match my payslip?',
      a: 'Only if your payslip really uses one flat rate. Most do not: bands, personal allowances, social insurance ceilings and pre-tax pension contributions all change the arithmetic. Put the effective rate from a recent payslip into the tax field and the estimate will track the real figure closely, but treat it as a planning number rather than a prediction.',
    },
    {
      q: 'How do I work out my effective tax rate?',
      a: 'Divide total tax by gross pay for the same period and multiply by 100. If a month shows 1,100 of tax on 5,000 gross, the effective rate is 22%, which is the number to enter here. Using the top band rate instead of the effective rate overstates the tax and understates take-home pay.',
    },
    {
      q: 'Why does the tool not convert an hourly rate into a monthly salary?',
      a: 'Because the answer depends on hours per week, weeks per year, unpaid breaks and overtime, and every one of those is a guess. Multiply the hourly rate by the hours you actually work in the period instead: 18 an hour for 40 hours is 720 a week, which is the figure to enter with the period set to Weekly.',
    },
    {
      q: 'What happens if deductions add up to more than gross pay?',
      a: 'The calculation stops and asks you to check the inputs. A negative net figure almost always means a period mismatch, such as a monthly salary with an annual deduction, or a stray extra digit. The tool refuses to display a number that would be misleading rather than simply wrong.',
    },
    {
      q: 'Are pension contributions taken out before or after tax?',
      a: 'In many countries pension contributions are taken before tax, which reduces taxable pay and therefore the tax itself. This calculator treats every deduction as coming out after tax, so the simplest accurate approach is to enter the effective rate that already reflects the relief, then list the pension amount in deductions once.',
    },
    {
      q: 'Does the currency choice convert anything?',
      a: 'No. It changes the symbol and the number formatting only. No exchange rate is applied, so 4,000 means 4,000 of whichever currency you select. If you are comparing a salary abroad, convert it yourself at the rate you would actually get and enter that figure.',
    },
  ],
  notes: [
    'This is an estimate, not tax advice. It does not apply any country tax rules, bands or social insurance rates.',
  ],
  related: ['percentage-calculator', 'loan-calculator', 'discount-calculator'],
  seeAlso: [
    {
      slug: 'loan-calculator',
      before: 'Once you know the monthly net figure, ',
      link: 'the loan calculator',
      after: ' shows what a monthly repayment would do to the rest of the budget.',
    },
    {
      slug: 'percentage-calculator',
      before: 'To check a rise, a bonus or a tax rate on its own, ',
      link: 'the percentage calculator',
      after: ' takes the rate and the base and gives the money.',
    },
    {
      slug: 'home',
      before: 'The other six tools are on ',
      link: 'the EverydayTools home page',
      after: ', from tips to word counts.',
    },
  ],
};
