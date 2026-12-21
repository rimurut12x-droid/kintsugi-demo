function group(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// 123456 -> "$1,234.56"; -500 -> "-$5.00"
export function formatAmount(cents: number, symbol = "$"): string {
  const sign = cents < 0 ? "-" : "";
  const whole = Math.trunc(Math.abs(cents) / 100);
  const frac = String(Math.abs(cents) % 100).padStart(2, "0");
  return `${sign}${symbol}${group(whole)}.${frac}`;
}

const SHAPE = /^-?\$\d{1,3}(,\d{3})*\.\d{2}$/;

// Amounts go on receipts, so refuse anything that does not look like money.
export function receiptLine(label: string, cents: number): string {
  const amount = formatAmount(cents);
  if (!SHAPE.test(amount)) throw new Error("Bad amount format");
  return `${label}: ${amount}`;
}
