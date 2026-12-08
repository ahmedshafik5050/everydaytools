export const discountTool = {
  id: 'discount',
  slug: 'discount-calculator',
  name: 'Discount Calculator',
  navName: 'Discount',
  title: 'Discount Calculator: Percent Off Price and Savings',
  metaDescription:
    'Enter a price and a percentage off to see the money saved and what you pay. Shows why two 20% discounts are not 40% off, with worked numbers.',
  h1: 'Discount Calculator',
  lead: 'Turn a percentage off into the exact amount saved and the price you actually pay.',
  icon: 'tag',
  keywords: 'discount, sale, percent off, price, savings, coupon, markdown',
  calculatorHeading: 'Work out a sale price',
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
    'A discount is a percentage of the ticket price taken off at the till. The shop works out the percentage on the price before the reduction, so 25% off a 200 item removes 50 and leaves 150. The panel shows the original price, the amount removed and the price you pay together, which is what you need to check a receipt or compare two shops offering different percentages.',
    'The part that catches shoppers is a second discount on top of the first. Two 20% reductions are not 40% off, because the second one is calculated on the reduced price: 200 becomes 160, then 128, which is 36% off in total. Swapping the order does not change the final price, since each step multiplies the last, but it does change how much money the second discount is worth.',
    'Sales tax normally applies to the price after the discount, so take the reduction first and add tax to what is left. Keep the cents the calculator shows rather than rounding at each step, because rounding twice can leave you a penny away from the till. All of the arithmetic happens in the page, so a price you type is not sent anywhere.',
  ],
  howTo: [
    {
      title: 'Enter the price before the discount',
      text: 'Use the ticket price, without a currency symbol. Zero is allowed, which is a quick way to check that the panel behaves.',
    },
    {
      title: 'Enter the percentage off',
      text: 'Type 25 for a quarter off. Anything from 0 to 100 works, and 100 gives a final price of zero.',
    },
    {
      title: 'Press Calculate discount',
      text: 'You get the money taken off, the final price and the percentage saved, all from the two numbers you entered.',
    },
    {
      title: 'Handle a second discount separately',
      text: 'If there is an extra percentage at the till, copy the final price, paste it in as the new original price and apply the second percentage. Adding the two percentages together gives the wrong answer.',
    },
  ],
  formulas: [
    { label: 'Discount amount', text: 'discount = original price × discount percentage ÷ 100' },
    { label: 'Final price', text: 'final price = original price − discount' },
    { label: 'Final price in one step', text: 'final price = original price × (1 − discount percentage ÷ 100)' },
  ],
  variables: [
    { symbol: 'original price', meaning: 'the price on the ticket, before anything is taken off' },
    { symbol: 'discount percentage', meaning: 'the share removed, between 0 and 100, calculated on the original price' },
    { symbol: 'discount', meaning: 'the money taken off, in the same currency as the price' },
    { symbol: 'final price', meaning: 'what you hand over, before any sales tax is added' },
  ],
  examples: [
    {
      title: 'A quarter off a 200 jacket',
      lines: [
        '25% of 200 is 50, so the discount is 50 and the jacket costs 150.',
        'The one-step version is 200 × 0.75 = 150, which is quicker once you know the rate.',
        'A 10% tax on the reduced price adds 15, so the amount out of pocket is 165.',
      ],
    },
    {
      title: 'Two reductions in a row',
      lines: [
        'A 200 item is 20% off, and the shop takes another 20% at the till.',
        'The first reduction takes 40 off, leaving 160. The second takes 32 off 160, leaving 128.',
        'The total reduction is 72, which is 36% of 200, not 40%. The gap widens as the percentages grow: 70% then 30% comes to 79% off, because 200 falls to 60 and then to 42.',
      ],
    },
    {
      title: 'Why a rise and a fall of the same size do not cancel',
      lines: [
        'A price cut from 200 to 150 is 25% off.',
        'Getting back from 150 to 200 is a rise of 50, which is 33.3% of 150.',
        'So a shop that raises prices 25% and then advertises 25% off has not returned to the old price: 200 becomes 250, and 25% off that is 187.50. The percentage is always measured on the number you start from.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Do two 20% discounts make 40% off?',
      a: 'No, they make 36% off. The second discount is calculated on the price after the first, so 200 goes to 160 and then to 128. Only the first discount is measured on the original ticket price, and that is why a "20% plus 20%" promotion always sounds better than it is.',
    },
    {
      q: 'Does the order of two discounts change what I pay?',
      a: 'The final price is the same either way, because each step multiplies the previous one and multiplication ignores order. What changes is the money the second discount removes: 20% off 200 then 20% off 160 takes 40 then 32, while the same two rates the other way round still total 72. Shops tend to apply the larger percentage first for display reasons, not for the total.',
    },
    {
      q: 'Should the discount come before or after sales tax?',
      a: 'Before, in almost every tax system. Tax is charged on the price the customer actually pays, so a 10% discount reduces the tax too. Working tax out first and discounting afterwards overstates both the tax and the final price, and the difference shows up on the receipt.',
    },
    {
      q: 'How do I find the original price from a sale price?',
      a: 'Divide by one minus the rate. If something cost 150 after 25% off, then 150 ÷ 0.75 = 200. Dividing by 0.75 feels wrong to most people at first, which is why the reverse direction trips people up more often than the forward one.',
    },
    {
      q: 'What does a 100% discount mean, and why is 120% rejected?',
      a: 'A 100% discount makes the item free: the money off equals the price and the final figure is zero. Above 100 the shop would be paying you to take the goods, which is a refund rather than a discount, so the field stops at 100.',
    },
    {
      q: 'How should I round the sale price?',
      a: 'The calculator keeps up to six decimals so the exact figure is visible, for example 62.993 on 89.99 at 30% off. Shops round that to 62.99, and some round to a friendly 62.95 or 63. Round once, at the end, and never round the intermediate discount, or the final figure drifts by a cent or two.',
    },
  ],
  notes: [],
  related: ['percentage-calculator', 'tip-calculator', 'salary-calculator'],
  seeAlso: [
    {
      slug: 'percentage-calculator',
      before: 'For a percentage that is not a price cut, ',
      link: 'the percentage calculator',
      after: ' answers the plain question of what a rate is worth on a number.',
    },
    {
      slug: 'tip-calculator',
      before: 'Restaurant bills add a percentage rather than remove one, and ',
      link: 'the tip calculator',
      after: ' handles that direction and the split between diners.',
    },
    {
      slug: 'home',
      before: 'The full set, including the loan and salary tools, is on ',
      link: 'the EverydayTools home page',
      after: '.',
    },
  ],
};
