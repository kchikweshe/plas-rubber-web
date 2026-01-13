import { Product } from './product'

export interface CartItem {
  id: string // Unique cart item ID (productId-variantId or just productId)
  product: Product
  variantId?: number
  variantName?: string
  quantity: number
  price: number // Price at time of adding to cart
}

export interface Cart {
  items: CartItem[]
  totalItems: number
  totalPrice: number
  updatedAt: string
}

export interface CartSummary {
  subtotal: number
  tax: number
  shipping: number
  total: number
}

export const CART_STORAGE_KEY = 'plasrubber_cart'

// Helper to generate unique cart item ID
export function generateCartItemId(productId: number, variantId?: number): string {
  return variantId ? `${productId}-${variantId}` : `${productId}`
}

// Helper to calculate cart totals
export function calculateCartTotals(items: CartItem[]): { totalItems: number; totalPrice: number } {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  return { totalItems, totalPrice }
}

// Helper to calculate cart summary with tax and shipping
export function calculateCartSummary(cart: Cart): CartSummary {
  const subtotal = cart.totalPrice
  const tax = subtotal * 0.15 // 15% tax rate
  const shipping = subtotal > 100 ? 0 : 10 // Free shipping over $100
  const total = subtotal + tax + shipping

  return {
    subtotal: Number(subtotal.toFixed(2)),
    tax: Number(tax.toFixed(2)),
    shipping: Number(shipping.toFixed(2)),
    total: Number(total.toFixed(2)),
  }
}
