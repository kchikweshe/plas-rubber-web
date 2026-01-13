import { Cart, CartItem, CART_STORAGE_KEY, calculateCartTotals, generateCartItemId } from '../../types/cart'
import { Product } from '../../types/product'

/**
 * Cart Service - Manages cart operations with localStorage
 * All cart operations are synchronous and persist to localStorage
 */
class CartService {
  /**
   * Get cart from localStorage
   */
  getCart(): Cart {
    if (typeof window === 'undefined') {
      return this.createEmptyCart()
    }

    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY)
      if (!stored) {
        return this.createEmptyCart()
      }

      const cart: Cart = JSON.parse(stored)
      return cart
    } catch (error) {
      console.error('Error reading cart from localStorage:', error)
      return this.createEmptyCart()
    }
  }

  /**
   * Save cart to localStorage
   */
  private saveCart(cart: Cart): void {
    if (typeof window === 'undefined') return

    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
    } catch (error) {
      console.error('Error saving cart to localStorage:', error)
    }
  }

  /**
   * Create empty cart
   */
  private createEmptyCart(): Cart {
    return {
      items: [],
      totalItems: 0,
      totalPrice: 0,
      updatedAt: new Date().toISOString(),
    }
  }

  /**
   * Add item to cart or update quantity if exists
   */
  addItem(product: Product, quantity: number = 1, variantId?: number, variantName?: string): Cart {
    const cart = this.getCart()
    const itemId = generateCartItemId(product.id, variantId)

    // Find existing item
    const existingItemIndex = cart.items.findIndex((item) => item.id === itemId)

    if (existingItemIndex >= 0) {
      // Update quantity of existing item
      cart.items[existingItemIndex].quantity += quantity
    } else {
      // Add new item
      const newItem: CartItem = {
        id: itemId,
        product,
        variantId,
        variantName,
        quantity,
        price: Number(product.price),
      }
      cart.items.push(newItem)
    }

    // Recalculate totals
    const totals = calculateCartTotals(cart.items)
    cart.totalItems = totals.totalItems
    cart.totalPrice = totals.totalPrice
    cart.updatedAt = new Date().toISOString()

    this.saveCart(cart)
    return cart
  }

  /**
   * Remove item from cart
   */
  removeItem(itemId: string): Cart {
    const cart = this.getCart()
    cart.items = cart.items.filter((item) => item.id !== itemId)

    // Recalculate totals
    const totals = calculateCartTotals(cart.items)
    cart.totalItems = totals.totalItems
    cart.totalPrice = totals.totalPrice
    cart.updatedAt = new Date().toISOString()

    this.saveCart(cart)
    return cart
  }

  /**
   * Update item quantity
   */
  updateQuantity(itemId: string, quantity: number): Cart {
    const cart = this.getCart()
    const itemIndex = cart.items.findIndex((item) => item.id === itemId)

    if (itemIndex >= 0) {
      if (quantity <= 0) {
        // Remove item if quantity is 0 or negative
        return this.removeItem(itemId)
      }

      cart.items[itemIndex].quantity = quantity

      // Recalculate totals
      const totals = calculateCartTotals(cart.items)
      cart.totalItems = totals.totalItems
      cart.totalPrice = totals.totalPrice
      cart.updatedAt = new Date().toISOString()

      this.saveCart(cart)
    }

    return cart
  }

  /**
   * Clear entire cart
   */
  clearCart(): Cart {
    const emptyCart = this.createEmptyCart()
    this.saveCart(emptyCart)
    return emptyCart
  }

  /**
   * Get cart item count
   */
  getItemCount(): number {
    const cart = this.getCart()
    return cart.totalItems
  }

  /**
   * Get cart total price
   */
  getTotalPrice(): number {
    const cart = this.getCart()
    return cart.totalPrice
  }

  /**
   * Check if product is in cart
   */
  isInCart(productId: number, variantId?: number): boolean {
    const cart = this.getCart()
    const itemId = generateCartItemId(productId, variantId)
    return cart.items.some((item) => item.id === itemId)
  }

  /**
   * Get specific cart item
   */
  getItem(productId: number, variantId?: number): CartItem | undefined {
    const cart = this.getCart()
    const itemId = generateCartItemId(productId, variantId)
    return cart.items.find((item) => item.id === itemId)
  }
}

// Export singleton instance
export const cartService = new CartService()
