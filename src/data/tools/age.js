export const ageTool = {
  id: 'age',
  slug: 'age-calculator',
  name: 'Age Calculator',
  navName: 'Age',
  title: 'Age Calculator: Exact Age in Years, Months and Days',
  metaDescription:
    'Find the exact age between two dates in years, months and days, plus the total days lived. Month-end and 29 February birthdays are counted properly.',
  h1: 'Age Calculator',
  lead: 'Get an exact age in years, months and days between any two dates, plus the total number of days.',
  icon: 'calendar',
  keywords: 'age, birthday, date of birth, years old, days lived, leap year',
  calculatorHeading: 'Measure an age between two dates',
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
    'An age in years, months and days is a comparison of calendar parts, not a division. The tool takes the year, month and day of both dates, subtracts them one at a time, and borrows days from the month before the target date whenever the target day number is smaller than the day of birth. That borrowing is the whole trick, and it is why the answer matches what a form, a school or a passport office expects.',
    'Borrowing keeps month-end birthdays honest. Someone born on 31 January measured on 28 February has not yet finished a full month, so the answer reads 0 months and 28 days rather than a rounded month. Leap days behave the same way: a person born on 29 February does not complete a year until 1 March in a year without a leap day, and the calculator says so instead of guessing.',
    'The total days figure counts calendar dates rather than subtracting clock timestamps, so a daylight saving change in between cannot shift the count by a day. Use it for forms that ask for an age at a given date, visa and school cut-off rules, anniversary planning, or a countdown to a birthday that has not happened yet.',
  ],
  howTo: [
    {
      title: 'Pick the date of birth',
      text: 'Type the date or use the browser picker. Impossible dates such as 30 February are rejected rather than quietly rolled into March.',
    },
    {
      title: 'Choose the date to measure to',
      text: 'Leave the second field empty to use today, or set a date in the future to see an age at a deadline, an exam or an event.',
    },
    {
      title: 'Press Calculate age',
      text: 'The panel shows years, months and days, the total days lived and the total whole months, all from the same pair of dates.',
    },
    {
      title: 'Check the parts add up',
      text: 'Years, months and days are whole numbers that together span the gap between the two dates. The total days figure is a separate, plain day count and will not match years × 365.',
    },
  ],
  formulas: [
    {
      label: 'Calendar age',
      text: 'years = target year − birth year, then adjust months and days, borrowing days from the previous month when the target day number is smaller',
    },
    { label: 'Total days lived', text: 'the number of calendar days between the two dates, counting the birth date as day zero' },
    { label: 'Total months', text: 'total months = years × 12 + months' },
  ],
  variables: [
    { symbol: 'birth date', meaning: 'the earlier of the two dates, and the one the count starts from' },
    { symbol: 'target date', meaning: 'the date the age is measured at, which can be today, a past date or a future one' },
    { symbol: 'years, months, days', meaning: 'whole calendar units, with days borrowed from the previous month so the three parts never go negative' },
    { symbol: 'total days', meaning: 'every day between the two dates, leap days included, with no rounding by month length' },
  ],
  examples: [
    {
      title: 'A round birthday',
      lines: [
        'Born on 1 January 2000, measured on 1 January 2025.',
        'The year, month and day all match, so the age is exactly 25 years, 0 months and 0 days.',
        'The day count is 9,132 days, which includes the leap days of 2000, 2004, 2008, 2012, 2016, 2020 and 2024.',
      ],
    },
    {
      title: 'A month-end birthday, one day short',
      lines: [
        'Born on 31 March 1995, measured on 28 February 2026.',
        'The day numbers cannot be subtracted, so the count borrows from January, which has 31 days: 28 + 31 − 31 = 28 days. Months then run out too, so a year is borrowed as well.',
        'The answer is 30 years, 10 months and 28 days, and 11,292 days in total. Anyone reading that as a flat 31 years would be a month and a bit out.',
      ],
    },
    {
      title: 'Born on 29 February',
      lines: [
        'Born on 29 February 2000, measured on 28 February 2025, which is not a leap year.',
        'The birth day of 29 does not exist in February 2025, so the full year is not complete: the age reads 24 years, 11 months and 30 days.',
        'Measure one day later, on 1 March 2025, and the answer is 25 years, 0 months and 0 days. That one day is the difference between being 24 and being 25 in any system that counts calendar years.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Why does my age show 0 months and 28 days instead of 1 month?',
      a: 'Because a month is counted from the birth day number, not from an average length. Born on 31 January, you have not completed a month by 28 February in a 28-day February: the day number you would need, 31, does not exist that month. The calculator reports the days actually lived, 28, instead of inventing a month.',
    },
    {
      q: 'How is a 29 February birthday treated in a normal year?',
      a: 'The age turns over on 1 March. A person born on 29 February 2000 is 24 years, 11 months and 30 days old on 28 February 2025, and exactly 25 on 1 March 2025. Some countries legally treat 28 February as the birthday, so check the rule where the age is being used.',
    },
    {
      q: 'Which date is used when I leave the second field empty?',
      a: 'Today, read from your own device at the moment you press Calculate. Nothing is frozen in advance, so if you leave the page open past midnight and press the button again, the age moves on by a day. Fill in a date instead when you need the same answer twice.',
    },
    {
      q: 'Can I measure backwards, from a birth date to a past date?',
      a: 'Not with this form. A target date earlier than the date of birth is rejected, because the result would be a negative age. If you need the gap between two past dates, enter the earlier one as the date of birth: the years, months and days are the same either way round.',
    },
    {
      q: 'Why is the total days figure not years × 365?',
      a: 'Because leap days add up. Twenty-five years contains six or seven 29 February dates depending on where the span starts, which is why 25 years comes to 9,132 days rather than 9,125. Dividing total days by 365 is the reason age calculators and spreadsheets drift apart over a lifetime.',
    },
    {
      q: 'Does daylight saving or travel change the result?',
      a: 'No. Both dates are read as plain calendar dates in your own timezone and compared part by part, so a clock change, a flight or a timezone setting cannot add or remove a day. Only the date you type matters, which is also why the answer is stable when you reopen the page later.',
    },
  ],
  notes: [],
  related: ['percentage-calculator', 'salary-calculator', 'word-counter'],
  seeAlso: [
    {
      slug: 'salary-calculator',
      before: 'Ages matter in payroll and pension rules, and ',
      link: 'the salary calculator',
      after: ' estimates take-home pay once you know the numbers a contract quotes.',
    },
    {
      slug: 'percentage-calculator',
      before: 'If you are turning the day count into a share of a lifetime, ',
      link: 'the percentage calculator',
      after: ' works out what part of the total a given number of days is.',
    },
    {
      slug: 'home',
      before: 'Every other tool, including the date-driven ones, is on ',
      link: 'the EverydayTools home page',
      after: ', each with a short description of the question it settles.',
    },
  ],
};
