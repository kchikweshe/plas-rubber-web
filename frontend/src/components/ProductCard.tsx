import React from 'react'
import Link from 'next/link'
import { getDiscountPercentage, getStockStatusLabel } from '@/types/product'

type Props = {
  id: string | number
  dataTestid?: string
  name: string
  price: number | string
  originalPrice?: number | string
  image: string
  stockStatus?: 'in_stock' | 'low_stock' | 'out_of_stock' | 'pre_order'
  isNew?: boolean
  isOnSale?: boolean
  isBestseller?: boolean
}

/**
 * ProductCard Component - PlasRubber brand theme
 * Single Responsibility: Display product summary and link to detail page
 */
export default function ProductCard({
  id,
  name,
  price,
  originalPrice,
  image,
  dataTestid="product-card",

  stockStatus = 'in_stock',
  isNew = false,
  isOnSale = false,
  isBestseller = false
}: Props) {
  const discount = originalPrice ? getDiscountPercentage(Number(originalPrice), Number(price)) : 0

  return (
    <Link
      href={`/product/${id}`}
      data-testid={dataTestid}
      className="group block bg-plas-gray-800 dark:bg-plas-gray-800 light:bg-white rounded-brand-lg overflow-hidden hover:ring-2 hover:ring-plas-green-500 transition-all duration-300 shadow-dark hover:shadow-green border border-transparent dark:border-transparent light:border-gray-200"
    >
      {/* Image container */}
      <div className="relative aspect-square bg-plas-gray-900 dark:bg-plas-gray-900 light:bg-gray-100 overflow-hidden">
        {/* Badges - Top Left */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
          {isNew && (
            <span className="px-3 py-1 bg-plas-green-500 text-white text-xs font-bold uppercase tracking-wider rounded-brand shadow-glow-green">
              New
            </span>
          )}
          {isOnSale && discount > 0 && (
            <span className="px-3 py-1 bg-plas-orange-500 text-white text-xs font-bold uppercase tracking-wider rounded-brand shadow-glow-orange">
              -{discount}% Off
            </span>
          )}
          {isBestseller && !isNew && (
            <span className="px-3 py-1 bg-plas-green-600 text-white text-xs font-bold uppercase tracking-wider rounded-brand shadow-glow-green">
              Bestseller
            </span>
          )}
        </div>

        {/* Stock status badge - Top Right */}
        {stockStatus !== 'in_stock' && (
          <div className="absolute top-3 right-3 z-10">
            <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-brand shadow-dark ${
              stockStatus === 'low_stock' ? 'bg-plas-warning text-plas-darker' :
              stockStatus === 'out_of_stock' ? 'bg-plas-gray-600 text-white' :
              'bg-plas-green-500 text-white'
            }`}>
              {stockStatus === 'low_stock' ? 'Low Stock' : stockStatus === 'out_of_stock' ? 'Out of Stock' : 'Pre-Order'}
            </span>
          </div>
        )}

        {/* Product Image */}
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />

        {/* Hover Overlay with Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-plas-darker via-plas-darker/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-4 left-4 right-4 flex gap-2">
            <button className="flex-1 px-4 py-3 bg-plas-green-500 text-white rounded-brand font-bold text-sm hover:bg-plas-green-600 transition-all shadow-green uppercase tracking-wide">
              View Details
            </button>
            <button
              onClick={(e) => {
                e.preventDefault()
                // Add to cart functionality
              }}
              className="p-3 bg-plas-gray-700 text-white rounded-brand hover:bg-plas-green-500 transition-all shadow-dark"
              aria-label="Add to cart"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 bg-plas-gray-800 dark:bg-plas-gray-800 light:bg-white">
        <h3 className="font-bold text-white dark:text-white light:text-gray-900 text-base mb-3 line-clamp-2 group-hover:text-plas-green-400 transition-colors leading-snug">
          {name}
        </h3>

        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <div className="flex items-baseline gap-2">
              {originalPrice && Number(originalPrice) > Number(price) && (
                <span className="text-sm text-plas-gray-400 line-through">
                  ${Number(originalPrice).toFixed(2)}
                </span>
              )}
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-white dark:text-white light:text-gray-900">
                ${Number(price).toFixed(2)}
              </span>
              <span className="text-xs text-plas-gray-400 dark:text-plas-gray-400 light:text-gray-500 font-semibold uppercase tracking-wide">USD</span>
            </div>
          </div>

          {/* Wishlist Button */}
          <button
            onClick={(e) => {
              e.preventDefault()
              // Add to wishlist functionality
            }}
            className="p-2 text-plas-gray-400 dark:text-plas-gray-400 light:text-gray-500 hover:text-plas-orange-400 transition-colors"
            aria-label="Add to wishlist"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>
      </div>
    </Link>
  )
}
