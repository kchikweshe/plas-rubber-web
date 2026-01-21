'use client'
import React, { useState, useEffect, useRef } from 'react'
import ProductCard from './ProductCard'
import { ProductGridSkeleton } from './LoadingSkeleton'

export type Product = {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  stockStatus?: 'in_stock' | 'low_stock' | 'out_of_stock' | 'pre_order'
  isNew?: boolean
  isOnSale?: boolean
  isBestseller?: boolean
}

type ProductGridProps = {
  products: Product[]
  loading?: boolean
  onLoadMore?: () => void
  hasMore?: boolean
  title?: string
  emptyMessage?: string
}

export default function ProductGrid({
  products,
  loading = false,
  onLoadMore,
  hasMore = false,
  title = 'Products',
  emptyMessage = 'No products found'
}: ProductGridProps) {
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const observerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!onLoadMore || !hasMore || loading) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoadingMore) {
          setIsLoadingMore(true)
          onLoadMore()
          setTimeout(() => setIsLoadingMore(false), 500)
        }
      },
      { threshold: 0.1 }
    )

    if (observerRef.current) {
      observer.observe(observerRef.current)
    }

    return () => observer.disconnect()
  }, [onLoadMore, hasMore, loading, isLoadingMore])

  if (loading && products.length === 0) {
    return (
      <div>
        {title && <h2 className="text-3xl font-playfair font-bold text-gray-900 mb-8">{title}</h2>}
        <ProductGridSkeleton count={6} />
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div>
        {title && <h2 className="text-3xl font-playfair font-bold text-gray-900 mb-8">{title}</h2>}
        <div className="text-center py-20 bg-white rounded-2xl border border-gray-200">
          <div className="text-6xl mb-4">📦</div>
          <p className="text-gray-600 text-lg">{emptyMessage}</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      {title && <h2 className="text-3xl font-playfair font-bold text-gray-900 mb-8">{title}</h2>}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 ">
        <div id='card-container' className='w-64 aspect-[4/3]'>

            {products.map((product) => (
              <ProductCard

                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                originalPrice={product.originalPrice}
                image={product.image}
                stockStatus={product.stockStatus}
                isNew={product.isNew}
                isOnSale={product.isOnSale}
                isBestseller={product.isBestseller}
              />

            ))}
       
        </div>

      </div>

      {hasMore && (
        <div ref={observerRef} className="mt-8">
          {isLoadingMore && <ProductGridSkeleton count={3} />}
        </div>
      )}
    </div>
  )
}
