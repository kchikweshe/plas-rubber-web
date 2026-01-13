'use client'
import React, { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import ProductGrid, { Product } from '@/components/ProductGrid'
import { getCategoryBySlug, categories } from '@/lib/categories'
import PageContainer from '@/components/PageContainer'
import Breadcrumb from '@/components/Breadcrumb'

// Mock data generator for category products
function generateCategoryProducts(categorySlug: string, offset: number, limit: number): Product[] {
  const baseProducts = [
    { name: 'Premium', basePrice: 25.0 },
    { name: 'Standard', basePrice: 15.0 },
    { name: 'Industrial Grade', basePrice: 35.0 },
    { name: 'Heavy Duty', basePrice: 45.0 },
    { name: 'Professional', basePrice: 30.0 },
    { name: 'Economy', basePrice: 12.0 }
  ]

  return Array.from({ length: limit }, (_, i) => {
    const template = baseProducts[(offset + i) % baseProducts.length]
    return {
      id: `${categorySlug}-${offset + i + 1}`,
      name: `${template.name} ${categorySlug.replace('-', ' ')} ${offset + i + 1}`,
      price: template.basePrice + (i % 3) * 5,
      image: '/placeholder-product.jpg'
    }
  })
}

export default function CategoryPage() {
  const params = useParams()
  const slug = params.slug as string
  const category = getCategoryBySlug(slug)

  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const PRODUCTS_PER_PAGE = 12

  useEffect(() => {
    loadInitialProducts()
  }, [slug])

  function loadInitialProducts() {
    setLoading(true)
    setTimeout(() => {
      const initialProducts = generateCategoryProducts(slug, 0, PRODUCTS_PER_PAGE)
      setProducts(initialProducts)
      setLoading(false)
      setPage(1)
      setHasMore(true)
    }, 600)
  }

  function loadMoreProducts() {
    if (!hasMore) return

    const nextPage = page + 1
    const offset = page * PRODUCTS_PER_PAGE

    setTimeout(() => {
      const newProducts = generateCategoryProducts(slug, offset, PRODUCTS_PER_PAGE)
      setProducts((prev) => [...prev, ...newProducts])
      setPage(nextPage)

      if (products.length + newProducts.length >= 36) {
        setHasMore(false)
      }
    }, 500)
  }

  if (!category) {
    return (
      <PageContainer>
        <div className="text-center py-16">
          <h1 className="text-4xl font-bold text-primary mb-4">Category Not Found</h1>
          <p className="text-secondary text-lg">The category you're looking for doesn't exist.</p>
        </div>
      </PageContainer>
    )
  }

  return (
    <PageContainer>
      {/* Breadcrumb */}
      <div className="max-w-[1920px] mx-auto px-6 lg:px-12 py-6">
        <Breadcrumb
          items={[
            { label: 'Products', href: '/products' },
            { label: category.name, active: true }
          ]}
        />
      </div>

      <PageContainer.Header
        title={category.name}
        description={category.description}
      />

      <ProductGrid
        products={products}
        loading={loading}
        onLoadMore={loadMoreProducts}
        hasMore={hasMore}
        title={`${category.name} Products`}
        emptyMessage={`No products available in ${category.name} category`}
      />

      {!hasMore && products.length > 0 && (
        <div className="text-center py-8 text-secondary">
          You've reached the end of {category.name} products
        </div>
      )}
    </PageContainer>
  )
}
