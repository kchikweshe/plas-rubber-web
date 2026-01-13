'use client'

import { useState, useEffect } from 'react'
import { productService } from '../lib/api/services/productService'
import type { Product } from '../lib/types'
import type { ApiError } from '../lib/api/client'

interface UseProductResult {
  product: Product | null
  loading: boolean
  error: ApiError | null
  refetch: () => void
}

/**
 * Custom hook for fetching a single product by ID
 */
export function useProduct(id: number | null): UseProductResult {
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<ApiError | null>(null)

  const fetchProduct = async () => {
    if (!id) {
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      setError(null)
      const data = await productService.getProduct(id)
      setProduct(data)
    } catch (err) {
      setError(err as ApiError)
      setProduct(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProduct()
  }, [id])

  return {
    product,
    loading,
    error,
    refetch: fetchProduct,
  }
}
