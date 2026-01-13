import { convertCurrency, formatPrice, EXCHANGE_RATES } from '../currency'

describe('Currency Utility', () => {
  describe('convertCurrency', () => {
    it('should convert USD to ZWG correctly', () => {
      const result = convertCurrency(100, 'USD', 'ZWG')
      const expectedRate = EXCHANGE_RATES.USD_TO_ZWG
      expect(result).toBe(100 * expectedRate)
      expect(result).toBeGreaterThan(0)
    })

    it('should convert ZWG to USD correctly', () => {
      const result = convertCurrency(100, 'ZWG', 'USD')
      const expectedRate = 1 / EXCHANGE_RATES.USD_TO_ZWG
      expect(result).toBeCloseTo(100 * expectedRate, 2)
    })

    it('should return same amount when converting to same currency', () => {
      expect(convertCurrency(100, 'USD', 'USD')).toBe(100)
      expect(convertCurrency(100, 'ZWG', 'ZWG')).toBe(100)
    })

    it('should handle zero amount', () => {
      expect(convertCurrency(0, 'USD', 'ZWG')).toBe(0)
    })

    it('should throw error for negative amounts', () => {
      expect(() => convertCurrency(-100, 'USD', 'ZWG')).toThrow(
        'Amount must be positive'
      )
    })

    it('should throw error for invalid currency codes', () => {
      expect(() => convertCurrency(100, 'USD', 'INVALID' as any)).toThrow(
        'Invalid currency code'
      )
      expect(() => convertCurrency(100, 'INVALID' as any, 'USD')).toThrow(
        'Invalid currency code'
      )
    })

    it('should round to 2 decimal places', () => {
      const result = convertCurrency(10.555, 'USD', 'ZWG')
      expect(result.toString().split('.')[1]?.length || 0).toBeLessThanOrEqual(2)
    })
  })

  describe('formatPrice', () => {
    it('should format USD price correctly', () => {
      expect(formatPrice(99.99, 'USD')).toBe('$99.99')
      expect(formatPrice(1000, 'USD')).toBe('$1,000.00')
      expect(formatPrice(0.5, 'USD')).toBe('$0.50')
    })

    it('should format ZWG price correctly', () => {
      expect(formatPrice(5000, 'ZWG')).toBe('ZWG 5,000.00')
      expect(formatPrice(100.5, 'ZWG')).toBe('ZWG 100.50')
    })

    it('should handle zero price', () => {
      expect(formatPrice(0, 'USD')).toBe('$0.00')
      expect(formatPrice(0, 'ZWG')).toBe('ZWG 0.00')
    })

    it('should throw error for invalid currency', () => {
      expect(() => formatPrice(100, 'INVALID' as any)).toThrow(
        'Invalid currency code'
      )
    })

    it('should handle large numbers with comma separation', () => {
      expect(formatPrice(1234567.89, 'USD')).toBe('$1,234,567.89')
    })
  })
})
