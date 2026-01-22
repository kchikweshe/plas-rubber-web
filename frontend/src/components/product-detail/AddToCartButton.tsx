'use client'

import { Product, ProductVariant } from '@/types/product'

type Props = {
  product: Product
  quantity: number
  selectedVariant: ProductVariant | null
  currentStock: number
  inCart: boolean
  addedToCart: boolean
  onAddToCart: () => void
}

export default function AddToCartButton({
  product,
  currentStock,
  addedToCart,
  inCart,
  onAddToCart,
}: Props) {
  return (
    <button
      onClick={onAddToCart}
      disabled={currentStock === 0}
      className="w-full px-8 py-5 bg-plas-green-500 text-white rounded-brand font-bold text-lg hover:bg-plas-green-600 transition-all shadow-green uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
    >
      {addedToCart ? (
        <>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Added to Cart!
        </>
      ) : (
        <>
          {currentStock === 0 ? (
            'Out of Stock'
          ) : product.stockStatus === 'pre_order' ? (
            'Pre-Order Now'
          ) : inCart ? (
            <>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
              Add More
            </>
          ) : (
            <>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              Add to Cart
            </>
          )}
        </>
      )}
    </button>
  )
}
