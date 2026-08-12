/**
 * Converts a positive integer into a Roman numeral string.
 * Supports any value up to a few thousand (plenty for calendar years).
 */
export function toRoman(num: number): string {
  if (!Number.isInteger(num) || num <= 0) {
    throw new RangeError("toRoman only supports positive integers");
  }

  const table: [number, string][] = [
    [1000, "M"],
    [900, "CM"],
    [500, "D"],
    [400, "CD"],
    [100, "C"],
    [90, "XC"],
    [50, "L"],
    [40, "XL"],
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
  ];

  let remaining = num;
  let result = "";

  for (const [value, symbol] of table) {
    while (remaining >= value) {
      result += symbol;
      remaining -= value;
    }
  }

  return result;
}

/** Current calendar year as a plain number, e.g. 2026 */
export function getCurrentYear(): number {
  return new Date().getFullYear();
}

/** Current calendar year in Roman numerals, e.g. "MMXXVI" */
export function getCurrentYearRoman(): string {
  return toRoman(getCurrentYear());
}