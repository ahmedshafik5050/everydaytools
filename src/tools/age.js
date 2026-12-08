import { ValidationError, daysInMonth, toLocalDate, todayISO } from '../utils/validation.js';

const MS_PER_DAY = 86400000;

function toUtcStamp({ year, month, day }) {
  return Date.UTC(year, month - 1, day);
}

/**
 * Age between two calendar dates, counted in whole years, months and days.
 * Local calendar components are compared, never raw UTC timestamps.
 * @param {string|Date} birthDate
 * @param {string|Date} [targetDate] defaults to today
 * @returns {{ years:number, months:number, days:number, totalDays:number, totalMonths:number, birthDate:string, targetDate:string }}
 */
export function calculateAge(birthDate, targetDate = todayISO()) {
  const birth = toLocalDate(birthDate, 'Date of birth');
  const target = toLocalDate(targetDate, 'Target date');

  const birthStamp = toUtcStamp(birth);
  const targetStamp = toUtcStamp(target);

  if (birthStamp > targetStamp) {
    throw new ValidationError('Date of birth cannot be in the future.');
  }

  let years = target.year - birth.year;
  let months = target.month - birth.month;
  let days = target.day - birth.day;

  if (days < 0) {
    months -= 1;
    const previousMonthYear = target.month === 1 ? target.year - 1 : target.year;
    const previousMonth = target.month === 1 ? 12 : target.month - 1;
    days += daysInMonth(previousMonthYear, previousMonth);
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return {
    years,
    months,
    days,
    totalDays: Math.round((targetStamp - birthStamp) / MS_PER_DAY),
    totalMonths: years * 12 + months,
    birthDate: toIso(birth),
    targetDate: toIso(target),
  };
}

function toIso({ year, month, day }) {
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}
