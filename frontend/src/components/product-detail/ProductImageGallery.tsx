'use client'

import { useState } from 'react'
import { Product } from '@/types/product'
import ProductBadges from './ProductBadges'

type Props = {
  product: Product
  currentPrice: number
}

export default function ProductImageGallery({ product, currentPrice }: Props) {
  const [selectedImage, setSelectedImage] = useState(product.primaryImage || product.images[0]?.url || '')

  return (
    <div className="lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden px-6 lg:px-12 py-6 space-y-4">
      {/* Main Image Container */}
      <div className="relative bg-gray-100 dark:bg-plas-gray-900 light:bg-gray-100 rounded-brand-lg overflow-hidden shadow-lg">
        <ProductBadges product={product} currentPrice={currentPrice} />

        {/* Main Image */}
        <div className="aspect-square p-8">
          <img
            src={selectedImage}
            alt={product.name}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-plas-darker/40 via-transparent to-transparent pointer-events-none"></div>
      </div>

      {/* Thumbnail Gallery */}
      {product.images.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {product.images.map((img) => (
            <button
              key={img.id}
              onClick={() => setSelectedImage(img.url)}
              className={`relative bg-gray-100 dark:bg-plas-gray-900 light:bg-gray-100 rounded-brand overflow-hidden border-2 transition-all hover:border-plas-green-500 ${
                selectedImage === img.url
                  ? 'border-plas-green-500 ring-2 ring-plas-green-500/50'
                  : 'border-gray-300 dark:border-plas-gray-700 light:border-gray-300'
              }`}
            >
              <div className="aspect-square p-2">
                <img src={img.url} alt={img.alt} className="w-full h-full object-contain" />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
