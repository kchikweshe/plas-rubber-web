'use client'
import React, { useState } from 'react'
import { categories } from '@/lib/categories'

export type FilterState = {
  minPrice: number
  maxPrice: number
  selectedCategories: string[]
  sortBy: 'name' | 'price-asc' | 'price-desc' | 'newest'
}

type FilterPanelProps = {
  filters: FilterState
  onFilterChange: (filters: FilterState) => void
  onReset: () => void
  productCount?: number
}

export default function FilterPanel({
  filters,
  onFilterChange,
  onReset,
  productCount
}: FilterPanelProps) {
  const [isExpanded, setIsExpanded] = useState(true)

  const handlePriceChange = (type: 'min' | 'max', value: string) => {
    const numValue = value === '' ? 0 : parseFloat(value)
    onFilterChange({
      ...filters,
      [type === 'min' ? 'minPrice' : 'maxPrice']: numValue
    })
  }

  const handleCategoryToggle = (categoryId: string) => {
    const newCategories = filters.selectedCategories.includes(categoryId)
      ? filters.selectedCategories.filter(id => id !== categoryId)
      : [...filters.selectedCategories, categoryId]

    onFilterChange({
      ...filters,
      selectedCategories: newCategories
    })
  }

  const handleSortChange = (sortBy: FilterState['sortBy']) => {
    onFilterChange({ ...filters, sortBy })
  }

  const activeFilterCount =
    (filters.minPrice > 0 ? 1 : 0) +
    (filters.maxPrice > 0 && filters.maxPrice < 1000 ? 1 : 0) +
    filters.selectedCategories.length

  return (
    <div className="bg-white border border-border rounded-lg shadow-sm">
      {/* Filter Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <h3 className="text-lg font-semibold text-primary">Filters</h3>
          {activeFilterCount > 0 && (
            <span className="px-2 py-1 bg-primary text-white text-xs rounded-full">
              {activeFilterCount}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {activeFilterCount > 0 && (
            <button
              onClick={onReset}
              className="text-sm text-secondary hover:text-primary transition-colors"
            >
              Clear all
            </button>
          )}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-secondary hover:text-primary transition-colors"
          >
            <svg
              className={`w-5 h-5 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="p-4 space-y-6">
          {/* Results Count */}
          {productCount !== undefined && (
            <div className="text-sm text-secondary">
              Showing <span className="font-semibold text-primary">{productCount}</span> products
            </div>
          )}

          {/* Sort By */}
          <div>
            <label className="block text-sm font-semibold text-secondary mb-2">
              Sort By
            </label>
            <select
              value={filters.sortBy}
              onChange={(e) => handleSortChange(e.target.value as FilterState['sortBy'])}
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-sm"
            >
              <option value="newest">Newest First</option>
              <option value="name">Name (A-Z)</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          {/* Price Range */}
          <div>
            <label className="block text-sm font-semibold text-secondary mb-3">
              Price Range
            </label>
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.minPrice || ''}
                  onChange={(e) => handlePriceChange('min', e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                  min="0"
                />
              </div>
              <span className="text-secondary">-</span>
              <div className="flex-1">
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.maxPrice || ''}
                  onChange={(e) => handlePriceChange('max', e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                  min="0"
                />
              </div>
            </div>
            <div className="mt-2 text-xs text-secondary">
              {filters.minPrice > 0 || filters.maxPrice > 0 ? (
                <span>
                  ${filters.minPrice || 0} - ${filters.maxPrice || '∞'}
                </span>
              ) : (
                <span>No price filter applied</span>
              )}
            </div>
          </div>

          {/* Categories */}
          <div>
            <label className="block text-sm font-semibold text-secondary mb-3">
              Categories
            </label>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {categories.map((category) => (
                <label
                  key={category.id}
                  className="flex items-center gap-2 cursor-pointer hover:bg-cardBg p-2 rounded transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={filters.selectedCategories.includes(category.id)}
                    onChange={() => handleCategoryToggle(category.id)}
                    className="w-4 h-4 text-primary border-border rounded focus:ring-2 focus:ring-primary"
                  />
                  <span className="text-sm text-secondary">{category.name}</span>
                </label>
              ))}
            </div>
            {filters.selectedCategories.length > 0 && (
              <div className="mt-2 text-xs text-secondary">
                {filters.selectedCategories.length} {filters.selectedCategories.length === 1 ? 'category' : 'categories'} selected
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
