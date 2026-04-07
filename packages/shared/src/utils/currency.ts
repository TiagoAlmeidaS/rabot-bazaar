/**
 * Currency formatting utilities
 */

/**
 * Format a price amount for display.
 * MedusaJS stores prices in the smallest unit (cents for USD).
 */
export function formatPrice(
  amount: number,
  currencyCode: string = "USD",
  locale: string = "en-US"
): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currencyCode.toUpperCase(),
    maximumFractionDigits: 0,
  }).format(amount)
}

/**
 * Convert from cents (integer) to display amount.
 * Useful when working directly with MedusaJS price values.
 */
export function centsToDecimal(cents: number): number {
  return cents / 100
}

/**
 * Convert from decimal to cents for storage.
 */
export function decimalToCents(amount: number): number {
  return Math.round(amount * 100)
}
