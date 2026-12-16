/**
 * Converts a whole-PKR or 2-decimal string/number to integer paisa without float drift.
 */
export function pkrToPaisa(pkrAmount: number | string): number {
  const str = typeof pkrAmount === 'number' ? pkrAmount.toFixed(2) : String(pkrAmount).trim();
  if (!/^-?\d+(\.\d{1,2})?$/.test(str)) {
    throw new Error(`Invalid PKR amount: ${str}`);
  }
  const negative = str.startsWith('-');
  const unsigned = negative ? str.slice(1) : str;
  const [whole, frac = ''] = unsigned.split('.');
  const paisa = Number.parseInt(whole, 10) * 100 + Number.parseInt(frac.padEnd(2, '0'), 10);
  return negative ? -paisa : paisa;
}

/**
 * Formats integer paisa as localized PKR string (e.g., 1850000 -> "PKR 18,500").
 */
export function formatPaisaAsPkr(paisa: number | bigint, includeDecimals = false): string {
  const num = typeof paisa === 'bigint' ? Number(paisa) : paisa;
  const pkr = num / 100;
  const formatted = pkr.toLocaleString('en-PK', {
    minimumFractionDigits: includeDecimals ? 2 : Number.isInteger(pkr) ? 0 : 2,
    maximumFractionDigits: 2,
  });
  return `PKR ${formatted}`;
}

/**
 * Sums an array of integer paisa amounts safely.
 */
export function sumPaisa(amounts: Array<number | bigint>): number {
  return amounts.reduce<number>((acc, val) => acc + (typeof val === 'bigint' ? Number(val) : val), 0);
}
