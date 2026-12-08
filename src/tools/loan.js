import { assertInteger, assertRange, toNumber, roundTo, ValidationError } from '../utils/validation.js';

/**
 * Fixed-rate loan with equal monthly payments.
 * @returns {{ principal:number, annualRate:number, years:number, months:number, monthlyPayment:number, totalPayment:number, totalInterest:number }}
 */
export function calculateLoan(principal, annualRate, years) {
  const amount = toNumber(principal, 'Loan amount');
  const rate = toNumber(annualRate, 'Annual interest rate');
  const term = toNumber(years, 'Loan term');

  if (amount <= 0) throw new ValidationError('Loan amount must be greater than zero.');
  assertRange(rate, 'Annual interest rate', { min: 0, max: 100 });
  assertInteger(term, 'Loan term', { min: 1, max: 50 });

  const months = term * 12;
  const monthlyRate = rate / 1200;

  const monthlyPayment =
    monthlyRate === 0
      ? amount / months
      : (amount * monthlyRate) / (1 - (1 + monthlyRate) ** -months);

  // Round the payment first, then total it, so the displayed monthly figure
  // multiplied by the number of payments matches the displayed total.
  const roundedPayment = roundTo(monthlyPayment, 2);
  const totalPayment = roundTo(roundedPayment * months, 2);

  return {
    principal: amount,
    annualRate: rate,
    years: term,
    months,
    monthlyPayment: roundedPayment,
    totalPayment,
    totalInterest: roundTo(totalPayment - amount, 2),
  };
}

/**
 * Year-by-year summary of the same loan, so the numbers on screen match the
 * monthly payment exactly (the last payment absorbs the rounding residue).
 */
export function buildYearlySchedule(result) {
  const { principal, months } = result;
  const monthlyRate = result.annualRate / 1200;
  const payment = result.monthlyPayment;
  const years = [];

  let balance = principal;
  let year = 1;
  let yearInterest = 0;
  let yearPrincipal = 0;

  for (let month = 1; month <= months; month += 1) {
    const interest = balance * monthlyRate;
    const remaining = months - month;
    const principalPart = remaining === 0 ? balance : Math.min(payment - interest, balance);
    balance = Math.max(0, balance - principalPart);

    yearInterest += interest;
    yearPrincipal += principalPart;

    if (month % 12 === 0 || month === months) {
      years.push({
        year,
        principalPaid: roundTo(yearPrincipal, 2),
        interestPaid: roundTo(yearInterest, 2),
        balance: roundTo(balance, 2),
      });
      year += 1;
      yearInterest = 0;
      yearPrincipal = 0;
    }
  }

  return years;
}
