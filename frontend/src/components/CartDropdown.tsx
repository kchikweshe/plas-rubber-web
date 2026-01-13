'use client'
import React, { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { useCart } from '@/contexts/CartContext'

/**
 * CartDropdown - Hoverable cart menu in navbar
 * Shows cart items, quantities, and total
 * Appears on hover over cart button
 */
export default function CartDropdown() {
  const { cart, removeFromCart, updateQuantity } = useCart()
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    setIsOpen(true)
  }

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false)
    }, 200) // 200ms delay before closing
  }

  return (
    <div
      ref={dropdownRef}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Cart Button */}
      <Link
        href="/cart"
        className="relative p-2 text-gray-600 dark:text-plas-gray-300 light:text-gray-600 hover:text-gray-900 dark:hover:text-white light:hover:text-gray-900 hover:bg-gray-100 dark:hover:bg-plas-gray-700 light:hover:bg-gray-100 rounded-brand transition-all"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
        {cart.totalItems > 0 && (
          <span className="absolute -top-1 -right-1 bg-plas-green-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-glow-green">
            {cart.totalItems}
          </span>
        )}
      </Link>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-96 bg-white dark:bg-plas-dark light:bg-white border border-gray-200 dark:border-plas-gray-700 light:border-gray-200 rounded-brand-lg shadow-xl overflow-hidden animate-fade-in z-50">
          {/* Header */}
          <div className="px-6 py-4 border-b border-gray-200 dark:border-plas-gray-700 light:border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-gray-900 dark:text-white light:text-gray-900">
                Shopping Cart
              </h3>
              <span className="text-sm text-gray-600 dark:text-plas-gray-400 light:text-gray-600">
                {cart.totalItems} {cart.totalItems === 1 ? 'item' : 'items'}
              </span>
            </div>
          </div>

          {/* Cart Items */}
          {cart.items.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <svg
                className="w-16 h-16 mx-auto mb-4 text-gray-400 dark:text-plas-gray-600 light:text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
              <p className="text-gray-600 dark:text-plas-gray-400 light:text-gray-600 mb-4">
                Your cart is empty
              </p>
              <Link
                href="/products"
                className="inline-block px-6 py-2 bg-plas-green-500 text-white rounded-brand font-semibold hover:bg-plas-green-600 transition-all"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <>
              {/* Cart Items List */}
              <div className="max-h-96 overflow-y-auto">
                {cart.items.map((item) => (
                  <div
                    key={item.id}
                    className="px-6 py-4 border-b border-gray-200 dark:border-plas-gray-700 light:border-gray-200 hover:bg-gray-50 dark:hover:bg-plas-gray-800 light:hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex gap-4">
                      {/* Product Image */}
                      {item.product.primaryImage && (
                        <Link href={`/product/${item.product.id}`}>
                          <img
                            src={item.product.primaryImage}
                            alt={item.product.name}
                            className="w-16 h-16 object-cover rounded"
                          />
                        </Link>
                      )}

                      {/* Product Info */}
                      <div className="flex-1 min-w-0">
                        <Link
                          href={`/product/${item.product.id}`}
                          className="font-semibold text-sm text-gray-900 dark:text-white light:text-gray-900 hover:text-plas-green-500 transition-colors line-clamp-2"
                        >
                          {item.product.name}
                        </Link>
                        {item.variantName && (
                          <p className="text-xs text-gray-600 dark:text-plas-gray-400 light:text-gray-600 mt-1">
                            {item.variantName}
                          </p>
                        )}
                        <div className="flex items-center justify-between mt-2">
                          {/* Quantity Controls */}
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-6 h-6 flex items-center justify-center bg-gray-200 dark:bg-plas-gray-700 light:bg-gray-200 hover:bg-gray-300 dark:hover:bg-plas-gray-600 light:hover:bg-gray-300 rounded text-gray-900 dark:text-white light:text-gray-900 font-bold text-sm transition-all"
                            >
                              -
                            </button>
                            <span className="text-sm font-semibold text-gray-900 dark:text-white light:text-gray-900 w-8 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-6 h-6 flex items-center justify-center bg-gray-200 dark:bg-plas-gray-700 light:bg-gray-200 hover:bg-gray-300 dark:hover:bg-plas-gray-600 light:hover:bg-gray-300 rounded text-gray-900 dark:text-white light:text-gray-900 font-bold text-sm transition-all"
                            >
                              +
                            </button>
                          </div>

                          {/* Price */}
                          <span className="font-bold text-sm text-plas-green-600 dark:text-plas-green-400 light:text-plas-green-600">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-400 dark:text-plas-gray-500 light:text-gray-400 hover:text-plas-error transition-colors"
                        aria-label="Remove item"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="px-6 py-4 bg-gray-50 dark:bg-plas-gray-800 light:bg-gray-50">
                {/* Total */}
                <div className="flex items-center justify-between mb-4">
                  <span className="font-bold text-gray-900 dark:text-white light:text-gray-900">Subtotal:</span>
                  <span className="font-bold text-xl text-plas-green-600 dark:text-plas-green-400 light:text-plas-green-600">
                    ${cart.totalPrice.toFixed(2)}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2">
                  <Link
                    href="/checkout"
                    className="block w-full px-6 py-3 bg-plas-green-500 text-white rounded-brand font-bold text-center hover:bg-plas-green-600 transition-all shadow-green"
                  >
                    Checkout
                  </Link>
                  <Link
                    href="/cart"
                    className="block w-full px-6 py-3 bg-gray-200 dark:bg-plas-gray-700 light:bg-gray-200 text-gray-900 dark:text-white light:text-gray-900 rounded-brand font-bold text-center hover:bg-gray-300 dark:hover:bg-plas-gray-600 light:hover:bg-gray-300 transition-all"
                  >
                    View Cart
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}
