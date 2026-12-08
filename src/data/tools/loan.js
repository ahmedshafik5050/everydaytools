export const loanTool = {
  id: 'loan',
  slug: 'loan-calculator',
  name: 'Loan Calculator',
  navName: 'Loan',
  title: 'Loan Calculator: Monthly Payment and Total Interest',
  metaDescription:
    'Work out the monthly payment, total repayment and total interest on a fixed-rate loan, with a year-by-year table showing how the balance falls.',
  h1: 'Loan Calculator',
  lead: 'See the monthly payment and the real cost of a fixed-rate loan before you sign.',
  icon: 'bank',
  keywords: 'loan, mortgage, car loan, monthly payment, interest, amortisation, finance',
  calculatorHeading: 'Work out a monthly repayment',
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
    'A repayment loan charges interest on the balance that is still outstanding, then uses whatever is left of the payment to reduce that balance. Because the balance starts large, the first payments are mostly interest and only a little principal. As the balance falls, the interest charge falls with it and more of each payment goes to the principal. The last payment clears whatever is left.',
    'The standard amortisation formula solves for the one payment that clears the loan exactly after the final month. That is why the monthly figure is not the loan divided by the number of months, and why a loan with any interest costs more in total than the amount borrowed. The year-by-year table shows the same arithmetic from the other direction: how much of each year went to interest and how much of the balance disappeared.',
    'What the model leaves out matters as much as what it includes. Arrangement fees, insurance, late charges and any rate that changes during the term are all outside it, and so are overpayments. Treat the output as a clean picture of the loan itself, then ask the lender for the total cost of credit, which is the figure that includes the fees this page cannot see.',
  ],
  howTo: [
    {
      title: 'Enter the amount borrowed',
      text: 'Use the principal, meaning the sum actually handed over, not the total you expect to repay. It must be greater than zero.',
    },
    {
      title: 'Add the annual interest rate',
      text: 'Type the yearly rate as a percentage, such as 7.5. Enter 0 to model an interest-free loan, which is a useful check that the payment equals the amount divided by the months.',
    },
    {
      title: 'Set the term in whole years',
      text: 'From 1 to 50 years. A 30-year mortgage is entered as 30, and the tool converts it to 360 monthly payments internally.',
    },
    {
      title: 'Press Calculate loan',
      text: 'The panel shows the monthly payment, the total repaid and the total interest, with a year-by-year table underneath that traces the balance down to zero.',
    },
  ],
  formulas: [
    { label: 'Monthly rate', text: 'r = annual rate ÷ 1200' },
    { label: 'Number of payments', text: 'n = years × 12' },
    { label: 'Monthly payment', text: 'payment = principal × r ÷ (1 − (1 + r) to the power of −n), and payment = principal ÷ n when the rate is 0' },
    { label: 'Total repayment', text: 'total = payment × n' },
    { label: 'Total interest', text: 'total interest = total repayment − principal' },
  ],
  variables: [
    { symbol: 'principal', meaning: 'the amount borrowed, before any interest or fees' },
    { symbol: 'r', meaning: 'the monthly interest rate, which is the annual rate divided by 12 and then by 100' },
    { symbol: 'n', meaning: 'the number of monthly payments, which is the term in years multiplied by 12' },
    { symbol: 'payment', meaning: 'the fixed amount due each month, rounded to the cent before the total is worked out' },
    { symbol: 'total interest', meaning: 'everything paid above the amount borrowed, and the figure to compare offers with' },
  ],
  examples: [
    {
      title: 'An interest-free loan',
      lines: [
        '12,000 over one year at 0% is 12 monthly payments of 1,000.',
        'The total repaid is 12,000 and the total interest is 0.',
        'This is the only case where the payment really is the loan divided by the months, which makes it a good check on any other result.',
      ],
    },
    {
      title: 'The case that surprises people: 12% does not mean 12% of the loan',
      lines: [
        '12,000 over one year at 12% costs 1,066.19 a month.',
        'Twelve payments come to 12,794.28, so the total interest is 794.28 rather than the 1,440 you get by taking 12% of 12,000.',
        'The reason is that the balance falls every month, and interest is charged on what is left, not on the original sum. The average balance over the year is roughly half the loan, which is why the interest is roughly half of 12% of it.',
      ],
    },
    {
      title: 'Stretching the term',
      lines: [
        'The same 12,000 at 12% over two years drops the payment from 1,066.19 to 564.88.',
        'The total repaid rises to 13,557.12, so the interest nearly doubles to 1,557.12.',
        'A longer term always lowers the monthly figure and always raises the total cost. The yearly table makes the trade visible: in year one most of the payment is interest, and the balance barely moves.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Why is the total interest lower than the rate times the loan?',
      a: 'Because interest is charged on the balance, and the balance falls with every payment. On 12,000 at 12% over one year, 12% of the original sum would be 1,440, but the average balance across the year is about 6,500, so the real charge is about 794. The longer the term, the closer the total interest gets to the simple rate calculation.',
    },
    {
      q: 'What does the year-by-year table show?',
      a: 'For each year it lists how much of the payments went to principal, how much went to interest, and the balance left at the end. Early years are interest-heavy and later years are principal-heavy. The final row ends at a zero balance, which is the check that the payment is right.',
    },
    {
      q: 'Why might the last payment differ from the monthly figure?',
      a: 'The monthly payment is rounded to the cent, and thirty years of rounding leaves a few cents either way, so a real lender adjusts the final instalment to clear the balance exactly. This page rounds the payment first and totals from it, so the figures on screen agree with each other to the cent.',
    },
    {
      q: 'Can I model a variable rate, fees or overpayments?',
      a: 'Not in one run. The model assumes one fixed rate and equal payments. For a rate change, run the calculation again on the remaining balance at the new rate for the remaining term. Overpayments save the most when made early, so if you plan them, ask the lender for a schedule that includes them rather than estimating from this page.',
    },
    {
      q: 'Is the annual rate the same as the APR?',
      a: 'No. The APR includes fees and the timing of payments, so it is always equal to or higher than the nominal rate entered here. Two loans with the same nominal rate can have different APRs once arrangement fees are counted, which is why the APR is the number to compare when shopping.',
    },
    {
      q: 'What term should I enter for a mortgage?',
      a: 'The term in whole years as the lender states it: 25 for a typical long mortgage, 30 in the United States, 20 or 15 for shorter deals. The field accepts 1 to 50 years. If a lender quotes a term in months, divide by 12 and note that a 330-month term does not fit a whole-year field.',
    },
  ],
  notes: [
    'Assumes a fixed interest rate and equal monthly payments. Bank fees, insurance and early repayment rules are not included.',
  ],
  related: ['salary-calculator', 'percentage-calculator', 'discount-calculator'],
  seeAlso: [
    {
      slug: 'salary-calculator',
      before: 'Before committing to a repayment, ',
      link: 'the salary calculator',
      after: ' shows what take-home pay the monthly figure has to come out of.',
    },
    {
      slug: 'percentage-calculator',
      before: 'To see the interest as a share of the amount borrowed, ',
      link: 'the percentage calculator',
      after: ' turns the two numbers into a rate you can compare across offers.',
    },
    {
      slug: 'home',
      before: 'The other calculators, including the discount and tip tools, are on ',
      link: 'the EverydayTools home page',
      after: '.',
    },
  ],
};
