/**
 * Type definitions for the application
 * Following Interface Segregation Principle
 */

import { SupportedCurrency } from './currency'

/**
 * Base Product type
 */
export interface Product {
  id: string
  name: string
  price: number
  image: string
  category?: string
  description?: string
}

/**
 * Product with detailed information for detail view
 */
export interface ProductDetail extends Product {
  description: string
  images?: string[]
  stock?: number
  specifications?: Record<string, string>
}

/**
 * Price information with dual currency support
 */
export interface PriceInfo {
  amount: number
  currency: SupportedCurrency
  formatted: string
}

/**
 * Product with dual currency pricing
 */
export interface ProductWithPricing extends Product {
  usdPrice: PriceInfo
  zwgPrice: PriceInfo
}
