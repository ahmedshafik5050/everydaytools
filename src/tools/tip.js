import { assertInteger, assertRange, toNumber, roundTo } from '../utils/validation.js';

/**
 * Tip and per-person split.
 * @returns {{ billAmount:number, tipPercent:number, people:number, tip:number, total:number, perPerson:number, tipPerPerson:number }}
 */
export function calculateTip(billAmount, tipPercent, people = 1) {
  const bill = toNumber(billAmount, 'Bill amount');
  const percent = toNumber(tipPercent, 'Tip percentage');
  const diners = toNumber(people, 'Number of people');

  assertRange(bill, 'Bill amount', { min: 0 });
  assertRange(percent, 'Tip percentage', { min: 0, max: 100 });
  assertInteger(diners, 'Number of people', { min: 1, max: 10000 });

  const tip = roundTo((bill * percent) / 100, 6);
  const total = roundTo(bill + tip, 6);

  return {
    billAmount: bill,
    tipPercent: percent,
    people: diners,
    tip,
    total,
    perPerson: roundTo(total / diners, 6),
    tipPerPerson: roundTo(tip / diners, 6),
  };
}
