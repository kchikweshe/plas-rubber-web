'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Product, ProductVariant, getStockStatusLabel, getDiscountPercentage } from '@/types/product'
import { useCart } from '@/contexts/CartContext'
import { useNotification } from '@/contexts/NotificationContext'
import ProductBreadcrumb from './product-detail/ProductBreadcrumb'
import ProductImageGallery from './product-detail/ProductImageGallery'
import ProductTitle from './product-detail/ProductTitle'
import ProductPrice from './product-detail/ProductPrice'
import StockIndicator from './product-detail/StockIndicator'
import VariantSelector from './product-detail/VariantSelector'
import QuantitySelector from './product-detail/QuantitySelector'
import AddToCartButton from './product-detail/AddToCartButton'
import SecondaryActions from './product-detail/SecondaryActions'
import ProductDescription from './product-detail/ProductDescription'
import ProductSpecifications from './product-detail/ProductSpecifications'
import ProductDetailsGrid from './product-detail/ProductDetailsGrid'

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

  // Prepare specifications for the component
  const specifications = product.specifications
    ? Array.isArray(product.specifications)
      ? product.specifications
      : Object.entries(product.specifications).map(([key, value]) => ({ key, value: value as string }))
    : []

  // Prepare materials array
  const materials = product.material ? [product.material] : []

  return (
    <div className=" dark:bg-plas-darker light:bg-gray-100 min-h-screen">
      <ProductBreadcrumb product={product} />

      {/* Main Content - 2 Column Layout */}
      <div className="max-w-[1920px] mx-auto">
        <div className="grid lg:grid-cols-2">
          {/* Column 1: Image Gallery */}
          <ProductImageGallery product={product} currentPrice={currentPrice} />

          {/* Column 2: Product Info - Scrollable */}
          <div className="lg:h-screen lg:overflow-y-auto px-6 lg:px-12 py-6 space-y-6">
            <ProductTitle
              product={product}
              currentSKU={currentSKU}
            />

            <ProductPrice
              currentPrice={currentPrice}
              originalPrice={product.originalPrice}
            />

            <StockIndicator currentStock={currentStock} />

            {product.hasVariants && product.variants && product.variants.length > 0 && (
              <VariantSelector
                variants={product.variants}
                variantType={product.variantType || 'Variant'}
                selectedVariant={selectedVariant}
                onSelectVariant={setSelectedVariant}
              />
            )}

            <QuantitySelector
              quantity={quantity}
              currentStock={currentStock}
              onQuantityChange={setQuantity}
            />

            <div className="space-y-3">
              <AddToCartButton
                product={product}
                quantity={quantity}
                selectedVariant={selectedVariant}
                currentStock={currentStock}
                inCart={inCart}
                addedToCart={addedToCart}
                onAddToCart={handleAddToCart}
              />
              <SecondaryActions productName={product.name} />
            </div>

            <ProductDescription description={product.description} />

            <ProductSpecifications specifications={specifications} />

            <ProductDetailsGrid
              brand={product.brand ? { name: product.brand } : undefined}
              materials={materials}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
