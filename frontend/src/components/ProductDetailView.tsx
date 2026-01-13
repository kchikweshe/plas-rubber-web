'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Product, ProductVariant, getStockStatusLabel, getDiscountPercentage } from '@/types/product'
import { useCart } from '@/contexts/CartContext'
import { useNotification } from '@/contexts/NotificationContext'

type Props = {
  product?: Product
  loading?: boolean
  error?: string
}

export default function ProductDetailView({ product, loading, error }: Props) {
  const router = useRouter()
  const { addToCart, isInCart } = useCart()
  const { success } = useNotification()
  const [selectedImage, setSelectedImage] = useState(product?.primaryImage || '')
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    product?.hasVariants && product?.variants ? product.variants[0] : null
  )
  const [quantity, setQuantity] = useState(1)
  const [addedToCart, setAddedToCart] = useState(false)

  // Handle add to cart
  const handleAddToCart = () => {
    if (!product) return

    addToCart(
      product,
      quantity,
      selectedVariant?.id,
      selectedVariant?.name
    )

    // Show success notification
    const variantText = selectedVariant ? ` (${selectedVariant.name})` : ''
    success(`${product.name}${variantText} added to cart!`, {
      duration: 3000,
      link: {
        label: 'View Cart',
        href: '/cart'
      }
    })

    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000) // Reset after 2 seconds
  }

  // Check if current product/variant is in cart
  const inCart = product ? isInCart(product.id, selectedVariant?.id) : false

  // Loading state
  if (loading) {
    return (
      <div className="bg-gray-50 dark:bg-plas-darker light:bg-gray-50 min-h-screen">
        <div className="max-w-[1920px] mx-auto px-6 lg:px-12 py-8">
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-gray-300 dark:border-plas-gray-700 light:border-gray-300 border-t-plas-green-500"></div>
            <p className="mt-6 text-gray-600 dark:text-plas-gray-300 light:text-gray-600 text-lg">Loading product...</p>
          </div>
        </div>
      </div>
    )
  }

  // Error state
  if (error || !product) {
    return (
      <div className="bg-gray-50 dark:bg-plas-darker light:bg-gray-50 min-h-screen">
        <div className="max-w-[1920px] mx-auto px-6 lg:px-12 py-8">
          <div className="text-center py-20 bg-white dark:bg-plas-gray-800 light:bg-white rounded-brand-lg border border-plas-error">
            <svg className="w-20 h-20 text-plas-error mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white light:text-gray-900 mb-3">Product Not Found</h2>
            <p className="text-gray-700 dark:text-plas-gray-300 light:text-gray-700 mb-8 text-lg">{error || 'The product you are looking for does not exist.'}</p>
            <Link
              href="/products"
              className="inline-block px-8 py-4 bg-plas-green-500 text-white rounded-brand font-bold hover:bg-plas-green-600 transition-all shadow-green uppercase tracking-wide"
            >
              Back to Products
            </Link>
          </div>
        </div>
      </div>
    )
  }

  // Calculate current price based on selected variant
  const currentPrice = Number(selectedVariant ? selectedVariant.price : product.price)
  const currentSKU = selectedVariant ? selectedVariant.sku : product.sku
  const currentStock = Number(selectedVariant ? selectedVariant.stockQuantity : product.stockQuantity)
  const discount = product.originalPrice ? getDiscountPercentage(product.originalPrice, currentPrice) : 0

  // Exchange rate (mock)
  const USD_TO_ZWG = 25.5
  const priceZWG = (currentPrice * USD_TO_ZWG).toFixed(2)

  return (
    <div className=" dark:bg-plas-darker light:bg-gray-100 min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-[1920px] mx-auto px-6 lg:px-12 py-6">
        <nav className="flex items-center gap-2 text-sm text-gray-600 dark:text-plas-gray-400 light:text-gray-600">
          <Link href="/" className="hover:text-plas-green-500 transition-colors font-medium">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-plas-green-500 transition-colors font-medium">Products</Link>
          <span>/</span>
          <Link href={`/category/${product.category.name}`} className="hover:text-plas-green-500 transition-colors font-medium">
            {product.category.name}
          </Link>
          <span>/</span>
          <span className="text-gray-900 dark:text-white light:text-gray-900 font-semibold">{product.name}</span>
        </nav>
      </div>

      {/* Main Content - 2 Column Layout */}
      <div className="max-w-[1920px] mx-auto">
        <div className="grid lg:grid-cols-2">
          {/* Column 1: Image Gallery - Static, fills container */}
          <div className="lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden px-6 lg:px-12 py-6 space-y-4">
            {/* Main Image Container */}
            <div className="relative bg-gray-100 dark:bg-plas-gray-900 light:bg-gray-100 rounded-brand-lg overflow-hidden shadow-lg">
              {/* Product Badges */}
              <div className="absolute top-6 left-6 z-10 flex flex-col gap-2">
                {product.isNew && (
                  <span className="px-4 py-2 bg-plas-green-500 text-white text-sm font-bold uppercase tracking-wider rounded-brand shadow-green">
                    New Arrival
                  </span>
                )}
                {product.isOnSale && discount > 0 && (
                  <span className="px-4 py-2 bg-plas-orange-500 text-white text-sm font-bold uppercase tracking-wider rounded-brand shadow-green">
                    -{discount}% Off
                  </span>
                )}
                {product.isBestseller && (
                  <span className="px-4 py-2 bg-plas-green-600 text-white text-sm font-bold uppercase tracking-wider rounded-brand shadow-green">
                    Bestseller
                  </span>
                )}
              </div>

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
                      selectedImage === img.url ? 'border-plas-green-500 ring-2 ring-plas-green-500/50' : 'border-gray-300 dark:border-plas-gray-700 light:border-gray-300'
                    }`}
                  >
                    <div className="aspect-square p-2">
                      <img
                        src={img.url}
                        alt={img.alt}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Column 2: Product Info - Scrollable */}
          <div className="lg:h-screen lg:overflow-y-auto px-6 lg:px-12 py-6 space-y-6">
            {/* Title & Category */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="px-4 py-2 bg-plas-green-500/20 text-plas-green-400 rounded-brand text-sm font-bold uppercase tracking-wider border border-plas-green-500/50">
                  {product.category.name}
                </span>
                {product.stockStatus !== 'in_stock' && (
                  <span className={`px-4 py-2 rounded-brand text-sm font-bold uppercase tracking-wider ${
                    product.stockStatus === 'low_stock' ? 'bg-plas-warning/20 text-plas-warning border border-plas-warning/50' :
                    product.stockStatus === 'out_of_stock' ? 'bg-plas-gray-700 text-plas-gray-300 border border-plas-gray-600' :
                    'bg-plas-green-500/20 text-plas-green-400 border border-plas-green-500/50'
                  }`}>
                    {getStockStatusLabel(product.stockStatus)}
                  </span>
                )}
              </div>
              <h1 data-testid="product-name" className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white light:text-gray-900 mb-4 leading-tight">
                {product.name}
              </h1>
              <p className="text-gray-600 dark:text-plas-gray-400 light:text-gray-600 text-sm uppercase tracking-wider">
                SKU: <span className="font-mono font-semibold text-plas-green-500 dark:text-plas-green-400 light:text-plas-green-600">{currentSKU}</span>
              </p>
            </div>

            {/* Price */}
            <div className="bg-white dark:bg-plas-gray-800 light:bg-white border border-gray-200 dark:border-plas-gray-700 light:border-gray-200 rounded-brand-lg p-6 shadow-sm">
              <div className="flex items-baseline gap-4 mb-3">
                {product.originalPrice && Number(product.originalPrice) > currentPrice && (
                  <span data-testid="original-price" className="text-xl text-gray-500 dark:text-plas-gray-500 light:text-gray-500 line-through">
                    ${Number(product.originalPrice).toFixed(2)}
                  </span>
                )}
                <span data-testid="price-usd" className="text-4xl font-bold text-gray-900 dark:text-white light:text-gray-900">
                  ${currentPrice.toFixed(2)}
                </span>
              </div>
              <div data-testid="price-zwg" className="text-xl font-bold text-plas-green-600 dark:text-plas-green-400 light:text-plas-green-600">
                ZWG {priceZWG}
              </div>
              <p className="text-xs text-gray-600 dark:text-plas-gray-400 light:text-gray-600 mt-2">
                Exchange rate: 1 USD = {USD_TO_ZWG} ZWG
              </p>
            </div>

            {/* Stock Indicator */}
            <div className="bg-white dark:bg-plas-gray-800 light:bg-white border border-gray-200 dark:border-plas-gray-700 light:border-gray-200 rounded-brand-lg p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="font-bold text-gray-900 dark:text-white light:text-gray-900 text-base uppercase tracking-wide">Stock Availability</span>
                <span data-testid="stock-status" className={`font-bold text-base ${
                  currentStock  > 20 ? 'text-plas-success' :
                  currentStock > 5 ? 'text-plas-warning' :
                  'text-plas-error'
                }`}>
                  {currentStock > 0 ? `${currentStock} units` : 'Out of Stock'}
                </span>
              </div>
              {currentStock > 0 && currentStock <= 20 && (
                <div className="w-full bg-gray-200 dark:bg-plas-gray-700 light:bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      currentStock > 10 ? 'bg-plas-success' : 'bg-plas-warning'
                    }`}
                    style={{ width: `${Math.min((currentStock / 20) * 100, 100)}%` }}
                  />
                </div>
              )}
            </div>

            {/* Variant Selector */}
            {product.hasVariants && product.variants && product.variants.length > 0 && (
              <div className="bg-white dark:bg-plas-gray-800 light:bg-white border border-gray-200 dark:border-plas-gray-700 light:border-gray-200 rounded-brand-lg p-5 shadow-sm">
                <label className="block font-bold text-gray-900 dark:text-white light:text-gray-900 mb-4 uppercase tracking-wider text-base">
                  Select {product.variantType}:
                </label>
                <div className="grid grid-cols-4 gap-3">
                  {product.variants.map((variant) => (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedVariant(variant)}
                      disabled={variant.stockQuantity === 0}
                      className={`px-4 py-3 rounded-brand font-bold text-sm transition-all border-2 ${
                        selectedVariant?.id === variant.id
                          ? 'bg-plas-green-500 text-white border-plas-green-500 shadow-green'
                          : variant.stockQuantity === 0
                          ? 'bg-gray-200 dark:bg-plas-gray-900 light:bg-gray-200 text-gray-400 dark:text-plas-gray-600 light:text-gray-400 border-gray-300 dark:border-plas-gray-700 light:border-gray-300 cursor-not-allowed'
                          : 'bg-gray-50 dark:bg-plas-gray-900 light:bg-gray-50 text-gray-900 dark:text-white light:text-gray-900 border-gray-300 dark:border-plas-gray-700 light:border-gray-300 hover:border-plas-green-500 hover:bg-gray-100 dark:hover:bg-plas-gray-700 light:hover:bg-gray-100'
                      }`}
                    >
                      {variant.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div className="bg-white dark:bg-plas-gray-800 light:bg-white border border-gray-200 dark:border-plas-gray-700 light:border-gray-200 rounded-brand-lg p-5 shadow-sm">
              <label className="block font-bold text-gray-900 dark:text-white light:text-gray-900 mb-4 uppercase tracking-wider text-base">
                Quantity:
              </label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 bg-gray-200 dark:bg-plas-gray-700 light:bg-gray-200 hover:bg-plas-green-500 text-gray-900 dark:text-white light:text-gray-900 hover:text-white rounded-brand font-bold text-xl transition-all"
                >
                  -
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Math.min(currentStock, parseInt(e.target.value) || 1)))}
                  className="w-20 h-12 text-center bg-gray-50 dark:bg-plas-gray-900 light:bg-gray-50 border-2 border-gray-300 dark:border-plas-gray-700 light:border-gray-300 rounded-brand text-gray-900 dark:text-white light:text-gray-900 font-bold text-xl focus:outline-none focus:border-plas-green-500"
                  min="1"
                  max={currentStock}
                />
                <button
                  onClick={() => setQuantity(Math.min(currentStock, quantity + 1))}
                  disabled={quantity >= currentStock}
                  className="w-12 h-12 bg-gray-200 dark:bg-plas-gray-700 light:bg-gray-200 hover:bg-plas-green-500 text-gray-900 dark:text-white light:text-gray-900 hover:text-white rounded-brand font-bold text-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  +
                </button>
                <span className="text-gray-600 dark:text-plas-gray-400 light:text-gray-600 ml-2 text-sm">
                  Max: <span className="font-bold text-gray-900 dark:text-white light:text-gray-900">{currentStock}</span>
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={handleAddToCart}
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
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        Add More
                      </>
                    ) : (
                      <>
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        Add to Cart
                      </>
                    )}
                  </>
                )}
              </button>
              <div className="grid grid-cols-2 gap-3">
                <button className="px-6 py-3 bg-gray-200 dark:bg-plas-gray-700 light:bg-gray-200 text-gray-900 dark:text-white light:text-gray-900 rounded-brand font-bold text-sm hover:bg-gray-300 dark:hover:bg-plas-gray-600 light:hover:bg-gray-300 transition-all uppercase tracking-wider flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  Wishlist
                </button>
                <button className="px-6 py-3 bg-gray-200 dark:bg-plas-gray-700 light:bg-gray-200 text-gray-900 dark:text-white light:text-gray-900 rounded-brand font-bold text-sm hover:bg-gray-300 dark:hover:bg-plas-gray-600 light:hover:bg-gray-300 transition-all uppercase tracking-wider flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                  Share
                </button>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white dark:bg-plas-gray-800 light:bg-white border border-gray-200 dark:border-plas-gray-700 light:border-gray-200 rounded-brand-lg p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 dark:text-white light:text-gray-900 mb-4 uppercase tracking-wider text-base flex items-center gap-2">
                <svg className="w-5 h-5 text-plas-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Product Description
              </h3>
              <p className="text-gray-700 dark:text-plas-gray-300 light:text-gray-700 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Specifications */}
            {product.specifications && (
              Array.isArray(product.specifications) ? (
                product.specifications.length > 0 && (
                  <div className="bg-white dark:bg-plas-gray-800 light:bg-white border border-gray-200 dark:border-plas-gray-700 light:border-gray-200 rounded-brand-lg p-6 shadow-sm">
                    <h3 className="font-bold text-gray-900 dark:text-white light:text-gray-900 mb-4 uppercase tracking-wider text-base flex items-center gap-2">
                      <svg className="w-5 h-5 text-plas-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                      Specifications
                    </h3>
                    <div className="space-y-3">
                      {product.specifications.map((spec: any) => (
                        <div key={spec.id} className="flex justify-between py-3 border-b border-gray-200 dark:border-plas-gray-700 light:border-gray-200 last:border-0">
                          <span className="font-semibold text-gray-600 dark:text-plas-gray-400 light:text-gray-600">{spec.key}:</span>
                          <span className="font-bold text-gray-900 dark:text-white light:text-gray-900">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              ) : (
                Object.keys(product.specifications).length > 0 && (
                  <div className="bg-white dark:bg-plas-gray-800 light:bg-white border border-gray-200 dark:border-plas-gray-700 light:border-gray-200 rounded-brand-lg p-6 shadow-sm">
                    <h3 className="font-bold text-gray-900 dark:text-white light:text-gray-900 mb-4 uppercase tracking-wider text-base flex items-center gap-2">
                      <svg className="w-5 h-5 text-plas-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                      Specifications
                    </h3>
                    <div className="space-y-3">
                      {Object.entries(product.specifications).map(([key, value]) => (
                        <div key={key} className="flex justify-between py-3 border-b border-gray-200 dark:border-plas-gray-700 light:border-gray-200 last:border-0">
                          <span className="font-semibold text-gray-600 dark:text-plas-gray-400 light:text-gray-600">{key}:</span>
                          <span className="font-bold text-gray-900 dark:text-white light:text-gray-900">{value as string}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              )
            )}

            {/* Product Details */}
            <div className="grid grid-cols-2 gap-4">
              {product.brand && (
                <div className="bg-white dark:bg-plas-gray-800 light:bg-white border border-plas-green-500/50 rounded-brand-lg p-5 text-center hover:bg-gray-50 dark:hover:bg-plas-gray-700 light:hover:bg-gray-50 transition-all">
                  <p className="text-xs text-plas-green-500 dark:text-plas-green-400 light:text-plas-green-600 font-semibold uppercase tracking-wider mb-2">Brand</p>
                  <p className="font-bold text-gray-900 dark:text-white light:text-gray-900 text-lg">{product.brand}</p>
                </div>
              )}
              {product.material && (
                <div className="bg-white dark:bg-plas-gray-800 light:bg-white border border-plas-orange-500/50 rounded-brand-lg p-5 text-center hover:bg-gray-50 dark:hover:bg-plas-gray-700 light:hover:bg-gray-50 transition-all">
                  <p className="text-xs text-plas-orange-500 dark:text-plas-orange-400 light:text-plas-orange-600 font-semibold uppercase tracking-wider mb-2">Material</p>
                  <p className="font-bold text-gray-900 dark:text-white light:text-gray-900 text-lg">{product.material}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
