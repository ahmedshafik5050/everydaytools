import { assertInteger, roundTo, toNumber, ValidationError } from '../utils/validation.js';
import { centsToMoney, divideRoundHalfUp, toUnits } from '../utils/money.js';

/**
 * Tip and per-person split, with an optional tax line and a choice between
 * tipping on the bill before tax or on the bill plus tax.
 *
 * Money is read straight from the typed text into whole cents and stays in
 * whole cents throughout, so the numbers the page shows add up: bill + tax +
 * tip is exactly the total, and the per-person shares are exactly the total
 * between them. The tip percentage is read as basis points (12.5% -> 1250) for
 * the same reason: the tip is worked out with integers, never with a binary
 * fraction of a decimal amount.
 */

export const TIP_BEFORE_TAX = 'before-tax';
export const TIP_AFTER_TAX = 'after-tax';

/**
 * Bounds that keep every figure a safe integer number of cents. The largest
 * possible total is a 1,000,000 bill plus 1,000,000 tax plus a 100% tip on
 * both, which is 4,000,000.00, or 400,000,000 cents: far below
 * Number.MAX_SAFE_INTEGER, so no cents can be lost.
 */
export const MAX_BILL = 1000000;
export const MAX_TAX = 1000000;
export const MAX_PEOPLE = 10000;
export const MAX_TIP_PERCENT = 100;

/** Decimal places an amount may have. A finer value is refused, not rounded. */
export const MONEY_DECIMALS = 2;

const BASIS_ALIASES = new Map([
  ['before-tax', TIP_BEFORE_TAX],
  ['before tax', TIP_BEFORE_TAX],
  ['pre-tax', TIP_BEFORE_TAX],
  ['pretax', TIP_BEFORE_TAX],
  ['after-tax', TIP_AFTER_TAX],
  ['after tax', TIP_AFTER_TAX],
  ['post-tax', TIP_AFTER_TAX],
  ['posttax', TIP_AFTER_TAX],
]);

function normalizeBasis(raw) {
  if (raw === null || raw === undefined) return TIP_BEFORE_TAX;
  const key = String(raw).trim().toLowerCase();
  if (key === '') return TIP_BEFORE_TAX;
  const basis = BASIS_ALIASES.get(key);
  if (!basis) throw new ValidationError('Choose whether the tip applies before or after tax.');
  return basis;
}

/**
 * The tax line is optional: an empty field means the bill has no tax. A value
 * that was typed has to be a number of 0 or more, to the cent.
 */
function readTax(raw) {
  if (raw === null || raw === undefined) return { cents: 0, entered: false };
  if (typeof raw === 'string' && raw.trim() === '') return { cents: 0, entered: false };
  return {
    cents: toUnits(raw, 'Tax', { decimals: MONEY_DECIMALS, min: 0, max: MAX_TAX }),
    entered: true,
  };
}

/**
 * Divide a whole number of cents between people without losing a cent: most
 * people pay the same amount and the leftover cents go one each to the first
 * few, so the shares always add back up to the amount divided.
 */
function splitCents(amountCents, people) {
  const lowCents = Math.floor(amountCents / people);
  const highCount = amountCents - lowCents * people;
  return {
    low: centsToMoney(lowCents),
    lowCount: people - highCount,
    high: centsToMoney(highCount > 0 ? lowCents + 1 : lowCents),
    highCount,
  };
}

/**
 * Tip and per-person split.
 * @param {number|string} billAmount the bill before tax, to the cent
 * @param {number|string} tipPercent the rate, to two decimal places
 * @param {number|string} [people]
 * @param {{ taxAmount?: number|string, tipBasis?: string }} [options]
 * @returns {object}
 */
export function calculateTip(billAmount, tipPercent, people = 1, options = {}) {
  const { taxAmount = '', tipBasis = TIP_BEFORE_TAX } = options ?? {};

  const billCents = toUnits(billAmount, 'Bill amount', {
    decimals: MONEY_DECIMALS,
    min: 0,
    max: MAX_BILL,
  });
  const basisPoints = toUnits(tipPercent, 'Tip percentage', {
    decimals: 2,
    min: 0,
    max: MAX_TIP_PERCENT,
  });
  const diners = toNumber(people, 'Number of people');
  assertInteger(diners, 'Number of people', { min: 1, max: MAX_PEOPLE });
  const basis = normalizeBasis(tipBasis);
  const tax = readTax(taxAmount);

  const taxedCents = billCents + tax.cents;
  // A bill of nothing earns no tip, whichever base is chosen: with no food on
  // the bill there is no service to reward, so tax on its own is not a base.
  const tipBaseCents = billCents === 0 ? 0 : basis === TIP_AFTER_TAX ? taxedCents : billCents;
  const tipCents = divideRoundHalfUp(tipBaseCents * basisPoints, 10000);
  const totalCents = taxedCents + tipCents;

  return {
    billAmount: centsToMoney(billCents),
    taxAmount: centsToMoney(tax.cents),
    taxEntered: tax.entered,
    taxedTotal: centsToMoney(taxedCents),
    tipBasis: basis,
    tipBase: centsToMoney(tipBaseCents),
    tipPercent: basisPoints / 100,
    tip: centsToMoney(tipCents),
    total: centsToMoney(totalCents),
    people: diners,
    cents: {
      bill: billCents,
      tax: tax.cents,
      taxed: taxedCents,
      tip: tipCents,
      total: totalCents,
    },
    perPerson: roundTo(totalCents / 100 / diners, 6),
    tipPerPerson: roundTo(tipCents / 100 / diners, 6),
    shares: splitCents(totalCents, diners),
    tipShares: splitCents(tipCents, diners),
  };
}
