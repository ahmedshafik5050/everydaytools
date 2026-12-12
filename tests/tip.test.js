import { describe, it, expect } from 'vitest';
import { tipTool } from '../src/data/tools/tip.js';
import {
  calculateTip,
  MAX_BILL,
  MAX_PEOPLE,
  MAX_TAX,
  TIP_AFTER_TAX,
  TIP_BEFORE_TAX,
} from '../src/tools/tip.js';

describe('Tip Calculator', () => {
  it('splits 100 with a 10% tip between two people', () => {
    const result = calculateTip(100, 10, 2);
    expect(result.tip).toBe(10);
    expect(result.total).toBe(110);
    expect(result.perPerson).toBe(55);
  });

  it('defaults to one person', () => {
    expect(calculateTip(50, 20).perPerson).toBe(60);
  });

  it('handles a zero tip', () => {
    const result = calculateTip(30, 0, 3);
    expect(result.tip).toBe(0);
    expect(result.perPerson).toBe(10);
  });

  it('rounds per-person amounts', () => {
    expect(calculateTip(100, 15, 3).perPerson).toBe(38.333333);
  });

  it('rejects zero people', () => {
    expect(() => calculateTip(100, 10, 0)).toThrow();
  });

  it('rejects fractional people', () => {
    expect(() => calculateTip(100, 10, 2.5)).toThrow(/whole number/);
  });

  it('rejects a tip above 100%', () => {
    expect(() => calculateTip(100, 150, 1)).toThrow();
  });
});

describe('Tip Calculator with tax', () => {
  it('tips on the bill before tax by default, even when tax is entered', () => {
    const result = calculateTip(120, 18, 1, { taxAmount: 12 });
    expect(result.tipBasis).toBe(TIP_BEFORE_TAX);
    expect(result.taxAmount).toBe(12);
    expect(result.taxedTotal).toBe(132);
    expect(result.tip).toBe(21.6);
    expect(result.total).toBe(153.6);
  });

  it('tips on the bill plus tax when the choice says so', () => {
    const result = calculateTip(120, 18, 1, { taxAmount: 12, tipBasis: TIP_AFTER_TAX });
    expect(result.tipBase).toBe(132);
    expect(result.tip).toBe(23.76);
    expect(result.total).toBe(155.76);
    expect(result.tip - 21.6).toBeCloseTo(2.16, 10);
  });

  it('adds the tax to the total whichever base the tip uses', () => {
    const before = calculateTip(100, 10, 1, { taxAmount: 10 });
    const after = calculateTip(100, 10, 1, { taxAmount: 10, tipBasis: 'after-tax' });
    expect(before.total).toBe(120);
    expect(after.total).toBe(121);
  });

  it('treats an empty tax field as no tax', () => {
    const result = calculateTip(100, 10, 2, { taxAmount: '' });
    expect(result.taxEntered).toBe(false);
    expect(result.taxAmount).toBe(0);
    expect(result.total).toBe(110);
  });

  it('treats a tax of zero exactly like no tax', () => {
    const none = calculateTip(100, 15, 3, { taxAmount: '' });
    const zero = calculateTip(100, 15, 3, { taxAmount: '0' });
    expect(zero.taxEntered).toBe(true);
    expect({ ...zero, taxEntered: false }).toEqual(none);
  });

  it('gives the same answer in both bases when there is no tax', () => {
    const before = calculateTip(87.4, 18, 3, { taxAmount: '' });
    const after = calculateTip(87.4, 18, 3, { taxAmount: '', tipBasis: TIP_AFTER_TAX });
    expect(after.tip).toBe(before.tip);
    expect(after.total).toBe(before.total);
    expect(after.shares).toEqual(before.shares);
  });

  it('rejects a negative tax', () => {
    expect(() => calculateTip(100, 10, 1, { taxAmount: -5 })).toThrow(/Tax must be between 0 and 1000000/);
  });

  it('rejects a tax that is not a number', () => {
    expect(() => calculateTip(100, 10, 1, { taxAmount: 'ten' })).toThrow(/Tax must be a number/);
  });

  it('rejects an unknown tip base', () => {
    expect(() => calculateTip(100, 10, 1, { tipBasis: 'sometimes' })).toThrow(/before or after tax/);
  });
});

describe('Tip Calculator on a zero bill', () => {
  it('gives a zero tip and zero shares on a zero bill', () => {
    const result = calculateTip(0, 15, 2);
    expect(result.tip).toBe(0);
    expect(result.total).toBe(0);
    expect(result.shares).toEqual({ low: 0, lowCount: 2, high: 0, highCount: 0 });
  });

  it('keeps the tax and charges no tip on it, before tax', () => {
    const result = calculateTip(0, 15, 1, { taxAmount: 3 });
    expect(result.tip).toBe(0);
    expect(result.tipBase).toBe(0);
    expect(result.total).toBe(3);
  });

  it('keeps the tax and charges no tip on it, after tax', () => {
    const result = calculateTip(0, 15, 1, { taxAmount: 10, tipBasis: TIP_AFTER_TAX });
    expect(result.tip).toBe(0);
    expect(result.tipBase).toBe(0);
    expect(result.total).toBe(10);
    expect(result.tipBasis).toBe(TIP_AFTER_TAX);
  });
});

describe('Tip Calculator and amounts finer than a cent', () => {
  it('refuses a bill with more than two decimal places', () => {
    expect(() => calculateTip('1.005', 15, 1)).toThrow(/Bill amount must have at most 2 decimal places/);
    expect(() => calculateTip('2.675', 15, 1)).toThrow(/Bill amount must have at most 2 decimal places/);
    expect(() => calculateTip('1.004', 15, 1)).toThrow(/at most 2 decimal places/);
    expect(() => calculateTip('1.006', 15, 1)).toThrow(/at most 2 decimal places/);
  });

  it('reads a two-decimal bill exactly, without a float round trip', () => {
    const result = calculateTip('1.00', 15, 1);
    expect(result.cents.bill).toBe(100);
    expect(result.billAmount).toBe(1);
    expect(result.tip).toBe(0.15);
    expect(result.total).toBe(1.15);
  });

  it('refuses a tax finer than a cent rather than counting it as zero', () => {
    expect(() => calculateTip(100, 15, 1, { taxAmount: '0.004' })).toThrow(/Tax must have at most 2 decimal places/);
    expect(() => calculateTip(100, 15, 1, { taxAmount: '0.001' })).toThrow(/at most 2 decimal places/);
  });

  it('refuses a percentage with more than two decimal places', () => {
    expect(() => calculateTip(100, '33.333', 1)).toThrow(/Tip percentage must have at most 2 decimal places/);
    expect(calculateTip(100, '33.33', 1).tip).toBe(33.33);
    expect(calculateTip(100, '12.5', 1).tip).toBe(12.5);
  });
});

describe('Tip Calculator bounds', () => {
  it('refuses a bill above the limit', () => {
    expect(() => calculateTip(MAX_BILL + 1, 15, 1)).toThrow(/Bill amount must be between 0 and 1000000/);
    expect(() => calculateTip('1000000.01', 15, 1)).toThrow(/between 0 and 1000000/);
  });

  it('refuses a tax above the limit', () => {
    expect(() => calculateTip(100, 15, 1, { taxAmount: MAX_TAX + 1 })).toThrow(/between 0 and 1000000/);
  });

  it('refuses more people than the limit', () => {
    expect(() => calculateTip(100, 15, MAX_PEOPLE + 1)).toThrow(/between 1 and 10000/);
  });

  it('refuses a percentage above 100', () => {
    expect(() => calculateTip(100, '100.01', 1)).toThrow(/between 0 and 100/);
  });

  it('keeps every cent at the largest allowed bill, tax and tip', () => {
    const result = calculateTip(MAX_BILL, 100, 1, { taxAmount: MAX_TAX, tipBasis: TIP_AFTER_TAX });
    expect(result.cents.bill).toBe(100000000);
    expect(result.cents.tax).toBe(100000000);
    expect(result.cents.taxed).toBe(200000000);
    expect(result.cents.tip).toBe(200000000);
    expect(result.cents.total).toBe(400000000);
    expect(Number.isSafeInteger(result.cents.total)).toBe(true);
    expect(result.total).toBe(4000000);
  });
});

describe('Tip Calculator rounding', () => {
  it('splits a total that does not divide evenly so the shares add up', () => {
    const result = calculateTip(100, 15, 3);
    expect(result.tip).toBe(15);
    expect(result.total).toBe(115);
    expect(result.shares).toEqual({ low: 38.33, lowCount: 2, high: 38.34, highCount: 1 });
    expect(result.tipShares).toEqual({ low: 5, lowCount: 3, high: 5, highCount: 0 });
  });

  it('always divides the total into shares that add back up', () => {
    for (let people = 1; people <= 12; people += 1) {
      for (const bill of [0.01, 9.99, 87.4, 100, 1234.56]) {
        for (const percent of [0, 12.5, 15, 18, 33.33]) {
          const result = calculateTip(bill, percent, people, {
            taxAmount: 1.11,
            tipBasis: TIP_AFTER_TAX,
          });
          const { low, lowCount, high, highCount } = result.shares;
          expect(lowCount + highCount).toBe(people);
          expect(Math.round((low * lowCount + high * highCount) * 100)).toBe(
            Math.round(result.total * 100),
          );
          expect(high - low).toBeLessThan(0.011);
        }
      }
    }
  });

  it('keeps the bill, the tax, the tip and the total consistent to the cent', () => {
    for (const bill of [0, 5, 87.4, 100, 1234.56]) {
      for (const taxAmount of [0, 0.1, 12, 99.99]) {
        for (const percent of [0, 15, 18, 100]) {
          for (const tipBasis of [TIP_BEFORE_TAX, TIP_AFTER_TAX]) {
            const result = calculateTip(bill, percent, 7, { taxAmount, tipBasis });
            expect(result.cents.bill + result.cents.tax + result.cents.tip).toBe(result.cents.total);
            expect(result.cents.bill + result.cents.tax).toBe(result.cents.taxed);
            expect(Math.round((result.billAmount + result.taxAmount + result.tip) * 100)).toBe(
              Math.round(result.total * 100),
            );
          }
        }
      }
    }
  });
});

describe('the tip page copy and the calculator agree', () => {
  const money = (value) => value.toFixed(2);
  const exampleText = tipTool.examples.flatMap((example) => example.lines).join(' ');

  it('the worked examples carry the figures this calculator produces', () => {
    const simple = calculateTip('100', '10', 2);
    expect(exampleText).toContain(money(simple.tip));
    expect(exampleText).toContain(money(simple.total));
    expect(exampleText).toContain(money(simple.perPerson));

    const before = calculateTip('120', '18', 1, { taxAmount: '12' });
    const after = calculateTip('120', '18', 1, { taxAmount: '12', tipBasis: TIP_AFTER_TAX });
    expect(exampleText).toContain(money(before.tip));
    expect(exampleText).toContain(money(before.total));
    expect(exampleText).toContain(money(after.tip));
    expect(exampleText).toContain(money(after.total));
    expect(exampleText).toContain(money(after.tip - before.tip));

    const thirds = calculateTip('100', '15', 3);
    expect(exampleText).toContain(money(thirds.shares.high));
    expect(exampleText).toContain(money(thirds.shares.low));

    const awkward = calculateTip('87.4', '18', 3);
    expect(exampleText).toContain(money(awkward.tip));
    expect(exampleText).toContain(money(awkward.total));
    expect(exampleText).toContain(money(awkward.shares.high));
    expect(exampleText).toContain(money(awkward.shares.low));
  });

  it('the formulas on the page describe what the code does', () => {
    const formulas = tipTool.formulas.map((formula) => formula.text).join(' ');
    expect(formulas).toContain('tip = tip base × tip percentage ÷ 100');
    expect(formulas).toContain('total = bill + tax + tip');
    expect(formulas).toContain('per person = total ÷ number of people');

    expect(calculateTip('50', '10', 1, { taxAmount: '5' }).tipBase).toBe(50);
    expect(calculateTip('50', '10', 1, { taxAmount: '5', tipBasis: TIP_AFTER_TAX }).tipBase).toBe(55);
    expect(calculateTip('0', '10', 1, { taxAmount: '5', tipBasis: TIP_AFTER_TAX }).tipBase).toBe(0);
  });

  it('the page states the decimals policy the calculator enforces', () => {
    const pageText = [tipTool.lead, ...tipTool.explanation, ...tipTool.howTo.map((step) => step.text), ...tipTool.faqs.map((faq) => faq.a)].join(' ');
    expect(pageText).toMatch(/refused/i);
    expect(pageText).toMatch(/cent/i);
    expect(() => calculateTip('1.005', 15, 1)).toThrow(/at most 2 decimal places/);
  });
});
