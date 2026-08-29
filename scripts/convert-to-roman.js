const ROMAN_NUMERALS = [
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

const MIN_VALUE = 1;
const MAX_VALUE = 3999;

/**
 * Converts an integer (1-3999) to its Roman numeral representation.
 * @param {number} value
 * @returns {string}
 */
export function convertToRoman(value) {
  let remaining = value;
  const result = [];

  for (const [amount, numeral] of ROMAN_NUMERALS) {
    while (remaining >= amount) {
      result.push(numeral);
      remaining -= amount;
    }
  }

  return result.join("");
}

/**
 * Validates a raw input string as a number convertible to Roman numerals.
 * @param {string} rawValue
 * @returns {{ valid: true, value: number } | { valid: false, message: string }}
 */
export function parseConvertibleNumber(rawValue) {
  const trimmed = rawValue.trim();

  if (trimmed === "") {
    return { valid: false, message: "Please enter a valid number." };
  }

  const numericValue = Number(trimmed);
  if (!Number.isFinite(numericValue)) {
    return { valid: false, message: "Please enter a valid number." };
  }

  if (numericValue < MIN_VALUE) {
    return {
      valid: false,
      message: `Please enter a number greater than or equal to ${MIN_VALUE}.`,
    };
  }

  if (numericValue > MAX_VALUE) {
    return {
      valid: false,
      message: `Please enter a number less than or equal to ${MAX_VALUE}.`,
    };
  }

  return { valid: true, value: Math.trunc(numericValue) };
}
