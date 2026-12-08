/**
 * Copy for the static pages that are not tool pages.
 */

export const HOME = {
  title: 'EverydayTools: Free Online Calculators for Everyday Tasks',
  metaDescription:
    'Seven free online calculators for percentages, age, discounts, salary, tips, word counts and loans. No sign up, no downloads, everything runs in your browser.',
  h1: 'Free online tools for everyday tasks',
  lead: 'Simple, fast and accurate calculators for the sums that come up in normal life. No account, no download, no charge.',
  searchLabel: 'Search tools',
  searchPlaceholder: 'Search tools, for example tip or loan',
  searchStatusAll: 'Showing all 7 tools.',
  why: {
    title: 'Why use EverydayTools',
    items: [
      {
        title: 'Every calculation runs in your browser',
        text: 'There is no server behind the calculators. Your numbers never leave the page, which is why the tools work the same way on a phone on a train as on a desktop.',
      },
      {
        title: 'The formula is on the page',
        text: 'Each tool prints the formula it uses and walks through three worked examples with real numbers, so you can check a result instead of trusting it.',
      },
      {
        title: 'Nothing to sign up for',
        text: 'No account, no email address, no paywall and no download. Open a tool, do the sum, close the tab.',
      },
      {
        title: 'Built to be read on a phone',
        text: 'Pages are plain HTML and CSS with small scripts, so they load quickly on a slow connection and the layout works on a small screen.',
      },
    ],
  },
  faq: {
    title: 'Frequently asked questions',
    items: [
      { q: 'Do I need an account?', a: 'No. Every tool works without signing in, and there is nothing to install.' },
      { q: 'Are the tools free?', a: 'Yes. All seven tools are free to use, with no usage limit and no paid tier.' },
      { q: 'Do the calculators store my numbers?', a: 'No. The arithmetic happens in your browser and nothing is sent to a server. The only thing the site stores is your light or dark theme choice.' },
      { q: 'Can I use the results in my own work?', a: 'Yes. Use the figures for budgeting, quotes, school work or planning. The one limit is that the results are estimates, not professional advice, which the disclaimer explains.' },
    ],
  },
};

export const ABOUT = {
  path: 'about',
  title: 'About EverydayTools',
  metaDescription: 'What EverydayTools is, how the calculators work, and what the site deliberately does not do.',
  h1: 'About EverydayTools',
  lead: 'A small set of free calculators for sums that come up often, built to be fast and honest about what they do.',
  blocks: [
    {
      heading: 'What this site is',
      paragraphs: [
        'EverydayTools is a collection of seven browser calculators: percentage, age, discount, salary, tip, word count and loan. Each one does a single job, shows the formula behind it and works through three examples with real numbers. The site has no accounts, no downloads and no paid tier.',
        'The tools exist because the same few sums come up constantly, and most of the pages that answer them are buried under advertising, pop ups or a sign up form. A calculator should open, take three numbers and give an answer.',
      ],
    },
    {
      heading: 'How the calculators work',
      paragraphs: [
        'Every tool is a small piece of JavaScript that runs on your device. The page loads, you type, the browser does the arithmetic. There is no server receiving your numbers, so nothing you enter is stored, logged or shared.',
        'The formulas are the standard ones for each calculation, and they are printed on every tool page. Where a formula has a limit, such as a loan that assumes one fixed interest rate, the page says so next to the result rather than in a footnote.',
      ],
    },
    {
      heading: 'What the site does not do',
      paragraphs: [
        'It does not give financial, tax or legal advice. The salary tool applies a flat rate you supply, and the loan tool models a clean fixed-rate loan without bank fees. Both are planning aids, not quotes.',
        'It does not track you. There is no analytics script, no advertising script and no cookie for anything except remembering whether you chose the light or dark theme. If advertising is ever added, this page and the privacy policy will be updated first.',
      ],
    },
  ],
};

export const CONTACT = {
  path: 'contact',
  title: 'Contact EverydayTools',
  metaDescription: 'How to report a problem with a calculator, suggest a tool or ask a question about EverydayTools.',
  h1: 'Contact',
  lead: 'Found a wrong result, a broken page or a tool that should exist? Email is the way to reach the site.',
  blocks: [
    {
      heading: 'Email',
      // TODO before launch: replace contact@example.com with the address Ahmed
      // wants to publish, in src/data/tools.js (SITE.contactEmail). This
      // placeholder is not a working mailbox.
      paragraphs: [
        'Write to contact@example.com. This address is a placeholder that must be replaced with a working mailbox before the site is published.',
        'There is no contact form on this page. A form needs a server to receive it, and this site is deliberately built without one, so email is the honest option.',
      ],
    },
    {
      heading: 'Reporting a wrong result',
      paragraphs: [
        'If a calculator gives an answer you believe is wrong, include the numbers you entered, the result you saw and the result you expected. That is usually enough to reproduce the problem and fix it.',
        'For anything that affects money, such as a loan payment or a net salary, check the figure against the lender or payroll document as well. The tools are planning aids and a second source is always worth the minute it takes.',
      ],
    },
  ],
};

export const NOT_FOUND = {
  title: 'Page not found',
  metaDescription: 'That page does not exist on EverydayTools. Browse the seven calculators instead.',
  h1: 'Page not found',
  lead: 'That address does not match a page on this site. The calculators below all work.',
};

export const PRIVACY = {
  path: 'privacy-policy',
  title: 'Privacy Policy',
  metaDescription: 'What EverydayTools stores, what it does not collect, and how the calculators keep your numbers on your own device.',
  h1: 'Privacy Policy',
  lead: 'The short version: the calculators run on your device, and the site does not collect the numbers you enter.',
  blocks: [
    {
      heading: 'What the calculators do with your input',
      paragraphs: [
        'Every calculation on this site runs in your browser using JavaScript that the page has already loaded. The numbers you type are not sent to a server, not written to a database and not attached to a profile. When you close the tab, they are gone.',
        'The word counter is the clearest example: your text stays in the text box on your device for as long as the page is open, and it is never transmitted.',
      ],
    },
    {
      heading: 'What is stored on your device',
      paragraphs: [
        'The site saves one preference in your browser local storage: whether you chose the light or dark theme. It contains no personal information and no identifiers, and clearing your browser storage removes it.',
        'There are no advertising cookies, no analytics scripts, no social media pixels and no third party embeds on any page.',
      ],
    },
    {
      heading: 'Server logs',
      paragraphs: [
        'The site is served as static files by a hosting provider. Like any web host, that provider may record standard request information such as the page requested, the time and the network address the request came from, in order to deliver the files and protect the service. That logging is controlled by the host, not by this site, and it is not linked to anything you calculate here.',
      ],
    },
    {
      heading: 'Advertising and third parties',
      paragraphs: [
        'The site currently shows no advertising and loads no third party scripts. If advertising is added later, this policy will be updated to name the provider, explain the cookies it sets and describe the choices available to you before any advertisement appears.',
        'The site contains no affiliate links at present. If affiliate links are added, they will be disclosed on the page where they appear.',
      ],
    },
    {
      heading: 'Children',
      paragraphs: [
        'The site is a set of calculators with no accounts and no user generated content. It does not knowingly collect information from anyone, including children.',
      ],
    },
    {
      heading: 'Changes and contact',
      paragraphs: [
        'If this policy changes, the new version will be published on this page. Questions about privacy can go to the contact address listed on the Contact page.',
      ],
    },
  ],
};

export const TERMS = {
  path: 'terms-of-use',
  title: 'Terms of Use',
  metaDescription: 'The terms that apply when you use the EverydayTools calculators and pages.',
  h1: 'Terms of Use',
  lead: 'Plain terms for a free set of calculators: use them freely, check anything that matters, and do not expect a warranty.',
  blocks: [
    {
      heading: 'Using the site',
      paragraphs: [
        'EverydayTools is free to use for personal, educational and commercial purposes. You do not need an account, and there is no limit on how many calculations you run.',
        'You may quote a result in your own work. You may not copy the site wholesale, resell it as your own product, or use it in a way that breaks the law.',
      ],
    },
    {
      heading: 'Accuracy and no warranty',
      paragraphs: [
        'The calculators are provided as they are. The formulas are standard and the code is tested, but no guarantee is made that every result is free of error or suitable for your particular purpose.',
        'Before you rely on a figure for money, tax, a loan or a legal deadline, confirm it with the organisation that will act on it. The disclaimer page explains the limits of each tool in more detail.',
      ],
    },
    {
      heading: 'Limitation of liability',
      paragraphs: [
        'To the extent the law allows, the site is not liable for losses that follow from using it or from being unable to use it. That includes decisions made on the basis of a result without independent confirmation.',
      ],
    },
    {
      heading: 'Availability',
      paragraphs: [
        'The site may change, and individual tools may be added, altered or removed. There is no promise of uninterrupted availability, although the pages are static files and have no server process that can go down.',
      ],
    },
    {
      heading: 'Changes to these terms',
      paragraphs: [
        'These terms may be updated as the site changes. The current version is always the one published on this page.',
      ],
    },
  ],
};

export const DISCLAIMER = {
  path: 'disclaimer',
  title: 'Disclaimer',
  metaDescription: 'The limits of each EverydayTools calculator, and why the results are estimates rather than professional advice.',
  h1: 'Disclaimer',
  lead: 'What each calculator can and cannot tell you.',
  blocks: [
    {
      heading: 'Estimates, not advice',
      paragraphs: [
        'Every tool on this site performs arithmetic on the numbers you give it. None of them knows your circumstances, and none of them provides financial, tax, legal or medical advice.',
        'For a decision that matters, use the result as a first estimate and confirm it with a qualified professional or with the organisation that will act on the figure.',
      ],
    },
    {
      heading: 'Tool by tool',
      paragraphs: [
        'The percentage and discount calculators are exact arithmetic on the numbers entered. They do not know about local tax rules, rounding conventions or shop policies.',
        'The salary calculator applies a single flat tax rate that you supply. It does not apply any country tax bands, allowances or social insurance rates, so its net figure is an estimate only.',
        'The loan calculator assumes one fixed interest rate and equal monthly payments. Arrangement fees, insurance, late charges and early repayment rules are not included, and the total cost of credit quoted by a lender will usually be higher.',
        'The age calculator uses the calendar conventions described on its own page. Where a birth date falls on 29 February, the exact day count is reported rather than a rounded one.',
        'The word counter counts by the rules printed on its page, including the rule that sentences are counted from end punctuation only.',
        'The tip calculator does no more than apply a percentage and divide. Tipping conventions differ between places and are yours to judge.',
      ],
    },
    {
      heading: 'No affiliation',
      paragraphs: [
        'EverydayTools is independent. It is not connected to any bank, lender, employer, tax authority or restaurant, and a result here is not a quote or an offer from any of them.',
      ],
    },
  ],
};
