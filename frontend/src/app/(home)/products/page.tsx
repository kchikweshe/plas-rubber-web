'use client'
import React, { useState } from 'react'
import ProductGrid, { Product } from '@/components/ProductGrid'
import FilterPanel, { FilterState } from '@/components/FilterPanel'
import { useProducts } from '@/hooks/useProducts'
import PageContainer from '@/components/PageContainer'
import Breadcrumb from '@/components/Breadcrumb'
import type { ProductFilters } from '@/lib/api/services/productService'

// Helper function to convert API product to ProductGrid format
const convertToGridProduct = (product: any): Product => ({
  id: product.id,
  name: product.name,
  price: product.price,
  originalPrice: product.original_price,
  image: product.images?.[0]?.image || product.primary_image || '/placeholder.jpg',
  stockStatus: product.stock_status || 'in_stock',
  isNew: false,
  isOnSale: !!product.original_price && product.original_price > product.price,
  isBestseller: product.is_featured || false,
})

export default function ProductsPage() {
  const [page, setPage] = useState(1)
  const PRODUCTS_PER_PAGE = 9

  const [filters, setFilters] = useState<FilterState>({
    minPrice: 0,
    maxPrice: 0,
    selectedCategories: [],
    sortBy: 'newest'
  })

  // Build API filters from UI filters
  const apiFilters: ProductFilters = {
    page,
    page_size: PRODUCTS_PER_PAGE,
    min_price: filters.minPrice > 0 ? filters.minPrice : undefined,
    max_price: filters.maxPrice > 0 ? filters.maxPrice : undefined,
    ordering: filters.sortBy === 'name' ? 'name' :
             filters.sortBy === 'price-asc' ? 'price' :
             filters.sortBy === 'price-desc' ? '-price' :
             '-created_at',
  }

  // Fetch products using custom hook
  const { products, loading, hasNext, refetch } = useProducts(apiFilters)

  // Convert API products to grid format
  const gridProducts = products.map(convertToGridProduct)

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters)
    setPage(1) // Reset to page 1 when filters change
  }

  const handleResetFilters = () => {
    setFilters({
      minPrice: 0,
      maxPrice: 0,
      selectedCategories: [],
      sortBy: 'newest'
    })
    setPage(1)
  }

  const handleLoadMore = () => {
    if (hasNext) {
      setPage(prevPage => prevPage + 1)
    }
  }

  return (
    <PageContainer>
      {/* Breadcrumb */}
      <div className="max-w-[1920px] mx-auto px-6 lg:px-12 py-6">
        <Breadcrumb items={[{ label: 'Products', active: true }]} />
      </div>

      <PageContainer.Header
        title="All Products"
        description="Browse our complete catalog of industrial plastics and rubbers"
      />

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
          {/* <FilterPanel
            filters={filters}
            onFilterChange={handleFilterChange}
            onReset={handleResetFilters}
            productCount={gridProducts.length}
          /> */}

        {/* Products Grid */}
        <PageContainer.Content>
          <ProductGrid
            products={gridProducts}
            loading={loading}
            onLoadMore={handleLoadMore}
            hasMore={hasNext}
            title="Product Catalog"
            emptyMessage="No products match your filters. Try adjusting your search criteria."
          />

          {!hasNext && gridProducts.length > 0 && (
            <div className="text-center py-8 text-secondary">
              You've reached the end of the catalog
            </div>
          )}
        </PageContainer.Content>
      </div>
    </PageContainer>
  )
}
