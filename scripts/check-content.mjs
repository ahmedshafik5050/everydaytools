#!/usr/bin/env node
/**
 * Content checks for the seven tool pages: required sections, FAQ counts,
 * title and description lengths, and cross-page duplication of sentences and
 * word shingles. Exits non-zero when something needs fixing.
 */
import { TOOLS } from '../src/data/tools.js';

const problems = [];
const report = [];

function sentences(text) {
  return text
    .replace(/\s+/g, ' ')
    .split(/(?<=[.!?])\s+/u)
    .map((line) => line.trim().toLowerCase())
    .filter((line) => line.length >= 40);
}

function shingles(text, size = 6) {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s']/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
  const set = new Set();
  for (let i = 0; i + size <= words.length; i += 1) set.add(words.slice(i, i + size).join(' '));
  return set;
}

function pageText(tool) {
  return [
    tool.lead,
    ...tool.explanation,
    ...tool.howTo.map((step) => `${step.title}. ${step.text}`),
    ...tool.formulas.map((formula) => `${formula.label}. ${formula.text}`),
    ...tool.variables.map((variable) => `${variable.symbol}: ${variable.meaning}`),
    ...tool.examples.flatMap((example) => [example.title, ...example.lines]),
    ...tool.faqs.flatMap((faq) => [faq.q, faq.a]),
    ...tool.seeAlso.map((item) => `${item.before}${item.link}${item.after}`),
  ].join(' ');
}

const seen = new Map();

for (const tool of TOOLS) {
  const title = tool.title;
  const description = tool.metaDescription;
  const text = pageText(tool);

  if (!tool.calculatorHeading) problems.push(`${tool.slug}: missing calculator heading`);
  if (!tool.variables || tool.variables.length < 2) problems.push(`${tool.slug}: needs a formula variable glossary`);
  if (tool.examples.length < 2) problems.push(`${tool.slug}: needs at least two worked examples`);
  if (tool.faqs.length < 4 || tool.faqs.length > 6) problems.push(`${tool.slug}: FAQ count ${tool.faqs.length} is outside 4 to 6`);
  if (title.length > 65) problems.push(`${tool.slug}: title is ${title.length} characters`);
  if (description.length < 110 || description.length > 165) {
    problems.push(`${tool.slug}: meta description is ${description.length} characters`);
  }
  if (!tool.seeAlso || tool.seeAlso.length < 2) problems.push(`${tool.slug}: needs descriptive internal links`);
  if (!tool.faqs.every((faq) => faq.a.length > 90)) problems.push(`${tool.slug}: a FAQ answer is too short to be useful`);

  const words = text.split(/\s+/).filter(Boolean).length;
  report.push({
    slug: tool.slug,
    words,
    faqs: tool.faqs.length,
    examples: tool.examples.length,
    titleLength: title.length,
    descriptionLength: description.length,
  });

  for (const sentence of sentences(text)) {
    if (!seen.has(sentence)) seen.set(sentence, new Set());
    seen.get(sentence).add(tool.slug);
  }
}

const sharedSentences = [...seen.entries()]
  .filter(([, slugs]) => slugs.size > 1)
  .map(([sentence, slugs]) => ({ sentence, slugs: [...slugs] }));

if (sharedSentences.length > 0) {
  problems.push(`${sharedSentences.length} sentence(s) appear on more than one page`);
}

// Pairwise 6-word shingle overlap, which catches paraphrased padding too.
const shingleMap = new Map(TOOLS.map((tool) => [tool.slug, shingles(pageText(tool))]));
const overlaps = [];
for (let i = 0; i < TOOLS.length; i += 1) {
  for (let j = i + 1; j < TOOLS.length; j += 1) {
    const a = shingleMap.get(TOOLS[i].slug);
    const b = shingleMap.get(TOOLS[j].slug);
    let shared = 0;
    for (const shingle of a) if (b.has(shingle)) shared += 1;
    const ratio = shared / Math.min(a.size, b.size);
    if (ratio > 0.02) {
      overlaps.push({ pair: `${TOOLS[i].slug} / ${TOOLS[j].slug}`, shared, ratio: Number(ratio.toFixed(4)) });
    }
  }
}

if (overlaps.length > 0) problems.push(`${overlaps.length} page pair(s) share more than 2% of their 6-word phrases`);

console.log(JSON.stringify({ report, sharedSentences, overlaps, problems }, null, 2));
if (problems.length > 0) {
  console.error(`\n${problems.length} content problem(s):`);
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exitCode = 1;
} else {
  console.log('\nContent checks passed.');
}
