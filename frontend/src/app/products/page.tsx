'use client'
import React, { useState, useEffect } from 'react'
import ProductGrid, { Product } from '../../components/ProductGrid'

// Mock data generator - replace with actual API calls
function generateProducts(offset: number, limit: number): Product[] {
  const productTemplates = [
    { name: 'PVC Pipe', basePrice: 12.5 },
    { name: 'Rubber Sheeting', basePrice: 25.0 },
    { name: 'Vee Belt', basePrice: 9.99 },
    { name: 'Conveyor Belt', basePrice: 45.0 },
    { name: 'O-Ring Set', basePrice: 15.99 },
    { name: 'Gasket Material', basePrice: 18.5 },
    { name: 'Hose Assembly', basePrice: 32.0 },
    { name: 'Seal Kit', basePrice: 22.5 },
    { name: 'Rubber Mat', basePrice: 28.99 },
    { name: 'PVC Sheet', basePrice: 35.0 }
  ]

  return Array.from({ length: limit }, (_, i) => {
    const template = productTemplates[(offset + i) % productTemplates.length]
    return {
      id: `product-${offset + i + 1}`,
      name: `${template.name} ${offset + i + 1}`,
      price: template.basePrice + (i % 5) * 2,
      image: '/placeholder-product.jpg'
    }
  })
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const PRODUCTS_PER_PAGE = 9

  // Initial load
  useEffect(() => {
    loadInitialProducts()
  }, [])

  function loadInitialProducts() {
    setLoading(true)
    // Simulate API delay
    setTimeout(() => {
      const initialProducts = generateProducts(0, PRODUCTS_PER_PAGE)
      setProducts(initialProducts)
      setLoading(false)
      setPage(1)
    }, 800)
  }

  function loadMoreProducts() {
    if (!hasMore) return

    const nextPage = page + 1
    const offset = page * PRODUCTS_PER_PAGE

    // Simulate API delay
    setTimeout(() => {
      const newProducts = generateProducts(offset, PRODUCTS_PER_PAGE)
      setProducts((prev) => [...prev, ...newProducts])
      setPage(nextPage)

      // Stop loading after 30 products for demo
      if (products.length + newProducts.length >= 30) {
        setHasMore(false)
      }
    }, 600)
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-primary mb-2">All Products</h1>
        <p className="text-secondary text-lg">
          Browse our complete catalog of industrial plastics and rubbers
        </p>
      </div>

      <ProductGrid
        products={products}
        loading={loading}
        onLoadMore={loadMoreProducts}
        hasMore={hasMore}
        title="Product Catalog"
        emptyMessage="No products available at this time"
      />

      {!hasMore && products.length > 0 && (
        <div className="text-center py-8 text-secondary">
          You've reached the end of the catalog
        </div>
      )}
    </div>
  )
}
