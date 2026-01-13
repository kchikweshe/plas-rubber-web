'use client'
import React, { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { useProducts } from '@/hooks/useProducts'
import { useSearch, useRecentSearches } from '@/hooks/useSearch'

interface SearchBarProps {
  /** Compact version for mobile menu */
  compact?: boolean
  /** Callback when search item is clicked (for closing modals) */
  onSelect?: () => void
}

/**
 * SearchBar - Enhanced search with predictive results
 * Features:
 * - Pill-shaped input (h-12, rounded-full)
 * - Search icon left, clear button right
 * - Live predictive results as you type
 * - Trending searches (hardcoded)
 * - Recent searches (localStorage)
 * - Keyboard navigation support
 */
export default function SearchBar({ compact = false, onSelect }: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [focusedIndex, setFocusedIndex] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Get all products for frontend filtering
  const { products } = useProducts({ page_size: 100 })
  const { results, loading } = useSearch(products, query)
  const { recentSearches, addRecentSearch, clearRecentSearches } = useRecentSearches()

  // Trending searches (hardcoded)
  const trendingSearches = ['pipes', 'rubber sheets', 'belts', 'seals', 'hoses']

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setQuery(value)
    setShowSuggestions(true)
    setFocusedIndex(-1)
  }

  const handleClear = () => {
    setQuery('')
    setShowSuggestions(false)
    setFocusedIndex(-1)
    inputRef.current?.focus()
  }

  const handleSelectProduct = (productId: number, productName: string) => {
    addRecentSearch(productName)
    setQuery('')
    setShowSuggestions(false)
    onSelect?.()
  }

  const handleTrendingClick = (search: string) => {
    setQuery(search)
    setShowSuggestions(true)
    inputRef.current?.focus()
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showSuggestions || results.length === 0) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setFocusedIndex((prev) => (prev < results.length - 1 ? prev + 1 : prev))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setFocusedIndex((prev) => (prev > 0 ? prev - 1 : -1))
    } else if (e.key === 'Enter' && focusedIndex >= 0) {
      e.preventDefault()
      const product = results[focusedIndex]
      handleSelectProduct(product.id, product.name)
    } else if (e.key === 'Escape') {
      setShowSuggestions(false)
    }
  }

  const showDropdown = showSuggestions && (query.length >= 2 || recentSearches.length > 0)

  return (
    <div className="relative w-full">
      {/* Search Input */}
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleInputChange}
          onFocus={() => setShowSuggestions(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search for products, categories..."
          className={`
            w-full px-12 border-2 bg-white dark:bg-plas-gray-800 light:bg-white
            border-gray-300 dark:border-plas-gray-700 light:border-gray-300
            text-gray-900 dark:text-white light:text-gray-900
            placeholder-gray-500 dark:placeholder-plas-gray-400 light:placeholder-gray-500
            focus:outline-none focus:ring-2 focus:ring-plas-green-500 focus:border-transparent
            transition-all
            ${compact ? 'h-10 text-sm rounded-brand' : 'h-12 text-base rounded-full'}
          `}
        />

        {/* Search Icon */}
        <svg
          className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 dark:text-plas-gray-400 light:text-gray-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>

        {/* Clear Button */}
        {query && (
          <button
            onClick={handleClear}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-gray-500 dark:text-plas-gray-400 light:text-gray-500 hover:text-gray-700 dark:hover:text-plas-gray-200 light:hover:text-gray-700 transition-colors"
            aria-label="Clear search"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Suggestions Dropdown */}
      {showDropdown && (
        <div
          ref={dropdownRef}
          className="absolute top-full mt-2 w-full bg-white dark:bg-plas-dark light:bg-white border border-gray-200 dark:border-plas-gray-700 light:border-gray-200 rounded-lg shadow-lg overflow-hidden z-50 animate-fade-in"
        >
          {/* Trending Searches */}
          {query.length < 2 && (
            <div className="p-4 border-b border-gray-200 dark:border-plas-gray-700 light:border-gray-200">
              <h4 className="text-xs font-semibold text-gray-700 dark:text-plas-gray-300 light:text-gray-700 uppercase tracking-wide mb-2">
                Trending
              </h4>
              <div className="flex flex-wrap gap-2">
                {trendingSearches.map((search) => (
                  <button
                    key={search}
                    onClick={() => handleTrendingClick(search)}
                    className="px-3 py-1 text-xs font-medium text-plas-green-600 dark:text-plas-green-400 light:text-plas-green-600 bg-plas-green-50 dark:bg-plas-gray-800 light:bg-plas-green-50 hover:bg-plas-green-100 dark:hover:bg-plas-gray-700 light:hover:bg-plas-green-100 rounded-full transition-colors"
                  >
                    {search}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Recent Searches */}
          {query.length < 2 && recentSearches.length > 0 && (
            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-semibold text-gray-700 dark:text-plas-gray-300 light:text-gray-700 uppercase tracking-wide">
                  Recent
                </h4>
                <button
                  onClick={clearRecentSearches}
                  className="text-xs text-gray-500 dark:text-plas-gray-400 light:text-gray-500 hover:text-gray-700 dark:hover:text-plas-gray-200 light:hover:text-gray-700"
                >
                  Clear
                </button>
              </div>
              <div className="space-y-1">
                {recentSearches.map((search, index) => (
                  <button
                    key={index}
                    onClick={() => handleTrendingClick(search)}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 dark:text-plas-gray-200 light:text-gray-700 hover:bg-gray-50 dark:hover:bg-plas-gray-800 light:hover:bg-gray-50 rounded transition-colors text-left"
                  >
                    <svg className="w-4 h-4 text-gray-400 dark:text-plas-gray-500 light:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {search}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Search Results */}
          {query.length >= 2 && (
            <div className="max-h-96 overflow-y-auto">
              {loading ? (
                <div className="text-center py-8">
                  <div className="inline-block animate-spin rounded-full h-6 w-6 border-3 border-gray-300 dark:border-plas-gray-700 light:border-gray-300 border-t-plas-green-500"></div>
                </div>
              ) : results.length === 0 ? (
                <div className="text-center py-8 px-4">
                  <p className="text-sm text-gray-500 dark:text-plas-gray-400 light:text-gray-500">
                    No products found for "{query}"
                  </p>
                </div>
              ) : (
                <div className="py-2">
                  {results.map((product, index) => (
                    <Link
                      key={product.id}
                      href={`/product/${product.id}`}
                      onClick={() => handleSelectProduct(product.id, product.name)}
                      className={`
                        flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-plas-gray-800 light:hover:bg-gray-50 transition-colors
                        ${index === focusedIndex ? 'bg-gray-50 dark:bg-plas-gray-800 light:bg-gray-50' : ''}
                      `}
                    >
                      {/* Product Image */}
                      {product.primaryImage && (
                        <img
                          src={product.primaryImage}
                          alt={product.name}
                          className="w-12 h-12 object-cover rounded"
                        />
                      )}

                      {/* Product Info */}
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm text-gray-900 dark:text-white light:text-gray-900 truncate">
                          {product.name}
                        </p>
                        {product.category && (
                          <p className="text-xs text-gray-500 dark:text-plas-gray-400 light:text-gray-500 truncate">
                            {product.category.name}
                          </p>
                        )}
                      </div>

                      {/* Price */}
                      <div className="text-right">
                        <p className="font-bold text-sm text-plas-green-500">
                          ${Number(product.price).toFixed(2)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
