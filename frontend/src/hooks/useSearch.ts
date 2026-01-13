import { useState, useEffect } from 'react'
import { Product } from '../lib/types'

/**
 * useSearch Hook - Frontend search filtering
 * Searches products by name, description, and category
 * No backend API required - filters existing product data
 */
export function useSearch(products: Product[], query: string) {
  const [results, setResults] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!query || query.trim().length < 2) {
      setResults([])
      return
    }

    setLoading(true)

    // Simulate slight delay for UX (optional)
    const timeoutId = setTimeout(() => {
      const searchTerm = query.toLowerCase().trim()

      const filtered = products.filter((product) => {
        const nameMatch = product.name.toLowerCase().includes(searchTerm)
        const descriptionMatch = product.description?.toLowerCase().includes(searchTerm)
        const categoryMatch = product.category?.name?.toLowerCase().includes(searchTerm)

        return nameMatch || descriptionMatch || categoryMatch
      })

      // Limit to top 8 results
      setResults(filtered.slice(0, 8))
      setLoading(false)
    }, 150) // 150ms debounce

    return () => clearTimeout(timeoutId)
  }, [products, query])

  return { results, loading }
}

/**
 * Recent Searches - localStorage utility
 */
export function useRecentSearches() {
  const STORAGE_KEY = 'plasrubber_recent_searches'
  const MAX_RECENT = 5

  const getRecentSearches = (): string[] => {
    if (typeof window === 'undefined') return []
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  }

  const addRecentSearch = (query: string) => {
    if (typeof window === 'undefined' || !query.trim()) return

    const recent = getRecentSearches()
    const filtered = recent.filter((q) => q.toLowerCase() !== query.toLowerCase())
    const updated = [query, ...filtered].slice(0, MAX_RECENT)

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  }

  const clearRecentSearches = () => {
    if (typeof window === 'undefined') return
    localStorage.removeItem(STORAGE_KEY)
  }

  return {
    recentSearches: getRecentSearches(),
    addRecentSearch,
    clearRecentSearches,
  }
}
