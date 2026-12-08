const numberFormatter = new Intl.NumberFormat('en-US', { maximumFractionDigits: 6 });
const moneyFormatters = new Map();

/** Group digits and drop trailing zeros, keeping up to 6 decimals. */
export function formatNumber(value) {
  if (!Number.isFinite(value)) return '—';
  return numberFormatter.format(value);
}

/** Fixed-decimal display used inside result rows. */
export function formatDecimal(value, decimals = 2) {
  if (!Number.isFinite(value)) return '—';
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatCurrency(value, currency = 'USD', { decimals = 2 } = {}) {
  if (!Number.isFinite(value)) return '—';
  const key = `${currency}:${decimals}`;
  if (!moneyFormatters.has(key)) {
    moneyFormatters.set(
      key,
      new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }),
    );
  }
  return moneyFormatters.get(key).format(value);
}

export function formatPercent(value, decimals = 2) {
  return `${formatDecimal(value, decimals)}%`;
}

export function pluralize(count, singular, plural = `${singular}s`) {
  return `${formatNumber(count)} ${count === 1 ? singular : plural}`;
}

export function formatDateISO({ year, month, day }) {
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}
