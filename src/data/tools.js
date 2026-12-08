/**
 * Every tool the site ships, with the copy its page needs.
 * The page generator reads this file in Node; nothing here runs in the browser.
 * Each tool keeps its own module under src/data/tools/ so the copy for one
 * page stays readable on its own.
 */
import { percentageTool } from './tools/percentage.js';
import { ageTool } from './tools/age.js';
import { discountTool } from './tools/discount.js';
import { salaryTool } from './tools/salary.js';
import { tipTool } from './tools/tip.js';
import { wordCounterTool } from './tools/word-counter.js';
import { loanTool } from './tools/loan.js';

export const SITE = {
  name: 'EverydayTools',
  tagline: 'Free online tools for everyday tasks',
  description:
    'Seven free browser calculators for percentages, age, discounts, salary, tips, word counts and loans. No sign up, no downloads, results in your browser only.',
  // The published GitHub Pages project site for this repository. Override with
  // SITE_URL for a custom domain or a user site; canonical links, Open Graph
  // tags, robots.txt and sitemap.xml are all built from this value.
  url: process.env.SITE_URL || 'https://ahmedshafik5050.github.io/everydaytools',
  // The published contact mailbox for the site. It must stay a real, monitored
  // address: it is the only way a visitor can reach the site.
  contactEmail: 'everydaytools.team@gmail.com',
  launchYear: 2026,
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
