/**
 * Currency Conversion Utility
 * Follows Single Responsibility Principle - handles only currency operations
 */

export type SupportedCurrency = 'USD' | 'ZWG'

export const EXCHANGE_RATES = {
  USD_TO_ZWG: 30.5, // 1 USD = 30.5 ZWG (Zimbabwe Gold)
} as const

/**
 * Interface for currency conversion (Interface Segregation Principle)
 */
export interface ICurrencyConverter {
  convert(amount: number, from: SupportedCurrency, to: SupportedCurrency): number
  format(amount: number, currency: SupportedCurrency): string
}

/**
 * Validates if a currency code is supported
 */
function isValidCurrency(currency: string): currency is SupportedCurrency {
  return currency === 'USD' || currency === 'ZWG'
}

/**
 * Converts amount from one currency to another
 *
 * @param amount - The amount to convert
 * @param from - Source currency code
 * @param to - Target currency code
 * @returns Converted amount rounded to 2 decimal places
 * @throws Error if amount is negative or currency codes are invalid
 */
export function convertCurrency(
  amount: number,
  from: SupportedCurrency,
  to: SupportedCurrency
): number {
  // Validate amount
  if (amount < 0) {
    throw new Error('Amount must be positive')
  }

  // Validate currency codes
  if (!isValidCurrency(from) || !isValidCurrency(to)) {
    throw new Error('Invalid currency code')
  }

  // Same currency - no conversion needed
  if (from === to) {
    return amount
  }

  // Handle zero amount
  if (amount === 0) {
    return 0
  }

  let result: number

  // Convert based on currency pair
  if (from === 'USD' && to === 'ZWG') {
    result = amount * EXCHANGE_RATES.USD_TO_ZWG
  } else if (from === 'ZWG' && to === 'USD') {
    result = amount / EXCHANGE_RATES.USD_TO_ZWG
  } else {
    // This should never happen due to validation above
    throw new Error('Unsupported currency conversion')
  }

  // Round to 2 decimal places
  return Math.round(result * 100) / 100
}

/**
 * Formats a price with proper currency symbol and thousand separators
 *
 * @param amount - The amount to format
 * @param currency - Currency code
 * @returns Formatted price string
 * @throws Error if currency code is invalid
 */
export function formatPrice(amount: number, currency: SupportedCurrency): string {
  if (!isValidCurrency(currency)) {
    throw new Error('Invalid currency code')
  }

  // Format number with 2 decimal places and thousand separators
  const formattedNumber = amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')

  if (currency === 'USD') {
    return `$${formattedNumber}`
  } else {
    return `ZWG ${formattedNumber}`
  }
}

/**
 * Currency Converter Class (Dependency Inversion Principle)
 * Can be injected as a dependency
 */
export class CurrencyConverter implements ICurrencyConverter {
  convert(amount: number, from: SupportedCurrency, to: SupportedCurrency): number {
    return convertCurrency(amount, from, to)
  }

  format(amount: number, currency: SupportedCurrency): string {
    return formatPrice(amount, currency)
  }
}

/**
 * Gets both USD and ZWG prices for a product
 *
 * @param usdPrice - Price in USD
 * @returns Object with both USD and ZWG prices
 */
export function getDualCurrencyPrices(usdPrice: number): {
  usd: number
  zwg: number
  usdFormatted: string
  zwgFormatted: string
} {
  const zwgPrice = convertCurrency(usdPrice, 'USD', 'ZWG')

  return {
    usd: usdPrice,
    zwg: zwgPrice,
    usdFormatted: formatPrice(usdPrice, 'USD'),
    zwgFormatted: formatPrice(zwgPrice, 'ZWG'),
  }
}
