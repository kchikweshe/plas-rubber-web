'use client'
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { Cart, CartItem } from '../types/cart'
import { cartService } from '../lib/services/cartService'
import { Product } from '../types/product'

interface CartContextType {
  cart: Cart
  isLoading: boolean
  addToCart: (product: Product, quantity?: number, variantId?: number, variantName?: string) => void
  removeFromCart: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void
  isInCart: (productId: number, variantId?: number) => boolean
  getCartItem: (productId: number, variantId?: number) => CartItem | undefined
  refreshCart: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

interface CartProviderProps {
  children: ReactNode
}

export function CartProvider({ children }: CartProviderProps) {
  const [cart, setCart] = useState<Cart>(() => cartService.getCart())
  const [isLoading, setIsLoading] = useState(false)

  // Load cart on mount
  useEffect(() => {
    setCart(cartService.getCart())
  }, [])

  // Refresh cart from localStorage
  const refreshCart = () => {
    setCart(cartService.getCart())
  }

  // Add item to cart
  const addToCart = (product: Product, quantity: number = 1, variantId?: number, variantName?: string) => {
    setIsLoading(true)
    try {
      const updatedCart = cartService.addItem(product, quantity, variantId, variantName)
      setCart(updatedCart)
    } catch (error) {
      console.error('Error adding to cart:', error)
    } finally {
      setIsLoading(false)
    }
  }

  // Remove item from cart
  const removeFromCart = (itemId: string) => {
    setIsLoading(true)
    try {
      const updatedCart = cartService.removeItem(itemId)
      setCart(updatedCart)
    } catch (error) {
      console.error('Error removing from cart:', error)
    } finally {
      setIsLoading(false)
    }
  }

  // Update item quantity
  const updateQuantity = (itemId: string, quantity: number) => {
    setIsLoading(true)
    try {
      const updatedCart = cartService.updateQuantity(itemId, quantity)
      setCart(updatedCart)
    } catch (error) {
      console.error('Error updating quantity:', error)
    } finally {
      setIsLoading(false)
    }
  }

  // Clear cart
  const clearCart = () => {
    setIsLoading(true)
    try {
      const updatedCart = cartService.clearCart()
      setCart(updatedCart)
    } catch (error) {
      console.error('Error clearing cart:', error)
    } finally {
      setIsLoading(false)
    }
  }

  // Check if product is in cart
  const isInCart = (productId: number, variantId?: number): boolean => {
    return cartService.isInCart(productId, variantId)
  }

  // Get specific cart item
  const getCartItem = (productId: number, variantId?: number): CartItem | undefined => {
    return cartService.getItem(productId, variantId)
  }

  const value: CartContextType = {
    cart,
    isLoading,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isInCart,
    getCartItem,
    refreshCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

// Custom hook to use cart context
export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
