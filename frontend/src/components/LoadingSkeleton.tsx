import React from 'react'

export function ProductCardSkeleton() {
  return (
    <div className="rounded-lg overflow-hidden shadow-md bg-cardBg p-0 animate-pulse">
      <div className="w-full h-48 bg-gray-300"></div>
      <div className="p-4">
        <div className="h-6 bg-gray-300 rounded w-3/4 mb-3"></div>
        <div className="h-5 bg-gray-300 rounded w-1/4 mb-4"></div>
        <div className="h-10 bg-gray-300 rounded w-full"></div>
      </div>
    </div>
  )
}

export function ProductGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  )
}

export function HeroSkeleton() {
  return (
    <section className="relative rounded-lg overflow-hidden shadow-lg mb-8 animate-pulse">
      <div className="bg-cardBg p-16 rounded-lg" style={{ minHeight: '400px' }}>
        <div className="max-w-4xl">
          <div className="h-12 bg-gray-300 rounded w-3/4 mb-4"></div>
          <div className="h-6 bg-gray-300 rounded w-1/2 mb-8"></div>
          <div className="h-12 bg-gray-300 rounded w-40"></div>
        </div>
      </div>
    </section>
  )
}
