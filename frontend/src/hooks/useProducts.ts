'use client'

import { useState, useEffect } from 'react'
import { productService, type ProductFilters, type PaginatedResponse } from '../lib/api/services/productService'
import type { Product } from '../lib/types'
import type { ApiError } from '../lib/api/client'

interface UseProductsResult {
  products: Product[]
  loading: boolean
  error: ApiError | null
  totalCount: number
  hasNext: boolean
  hasPrevious: boolean
  refetch: () => void
}

/**
 * Custom hook for fetching products with filters
 */
export function useProducts(filters?: ProductFilters): UseProductsResult {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<ApiError | null>(null)
  const [totalCount, setTotalCount] = useState(0)
  const [hasNext, setHasNext] = useState(false)
  const [hasPrevious, setHasPrevious] = useState(false)

  const fetchProducts = async () => {
    try {
      setLoading(true)
      setError(null)
      const response: PaginatedResponse<Product> = await productService.getProducts(filters)
      setProducts(response.results)
      setTotalCount(response.count)
      setHasNext(!!response.next)
      setHasPrevious(!!response.previous)
    } catch (err) {
      setError(err as ApiError)
      setProducts([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [JSON.stringify(filters)])

  return {
    products,
    loading,
    error,
    totalCount,
    hasNext,
    hasPrevious,
    refetch: fetchProducts,
  }
}

/**
 * Custom hook for fetching featured products
 */
export function useFeaturedProducts(limit?: number): UseProductsResult {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<ApiError | null>(null)
  const [totalCount, setTotalCount] = useState(0)

  const fetchFeaturedProducts = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await productService.getFeaturedProducts(limit)
      setProducts(response.results)
      setTotalCount(response.count)
    } catch (err) {
      setError(err as ApiError)
      setProducts([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchFeaturedProducts()
  }, [limit])

  return {
    products,
    loading,
    error,
    totalCount,
    hasNext: false,
    hasPrevious: false,
    refetch: fetchFeaturedProducts,
  }
}

/**
 * Custom hook for fetching new arrivals
 */
export function useNewArrivals(limit?: number): UseProductsResult {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<ApiError | null>(null)
  const [totalCount, setTotalCount] = useState(0)

  const fetchNewArrivals = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await productService.getNewArrivals(limit)
      setProducts(response.results)
      setTotalCount(response.count)
    } catch (err) {
      setError(err as ApiError)
      setProducts([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchNewArrivals()
  }, [limit])

  return {
    products,
    loading,
    error,
    totalCount,
    hasNext: false,
    hasPrevious: false,
    refetch: fetchNewArrivals,
  }
}
