'use client'

import { useState, useEffect } from 'react'
import {
  categoryService,
  type Category,
  type MainCategory,
  type SubCategory,
  type CategoryTree
} from '../lib/api/services/categoryService'
import type { ApiError } from '../lib/api/client'

interface UseCategoriesResult {
  categories: Category[]
  loading: boolean
  error: ApiError | null
  refetch: () => void
}

interface UseMainCategoriesResult {
  mainCategories: MainCategory[]
  loading: boolean
  error: ApiError | null
  refetch: () => void
}

interface UseSubCategoriesResult {
  subCategories: SubCategory[]
  loading: boolean
  error: ApiError | null
  refetch: () => void
}

interface UseCategoryTreeResult {
  tree: CategoryTree[]
  loading: boolean
  error: ApiError | null
  refetch: () => void
}

/**
 * Custom hook for fetching all categories
 */
export function useCategories(): UseCategoriesResult {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<ApiError | null>(null)

  const fetchCategories = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await categoryService.getCategories()
      setCategories(data)
    } catch (err) {
      setError(err as ApiError)
      setCategories([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  return {
    categories,
    loading,
    error,
    refetch: fetchCategories,
  }
}

/**
 * Custom hook for fetching main categories (Tier 1)
 */
export function useMainCategories(): UseMainCategoriesResult {
  const [mainCategories, setMainCategories] = useState<MainCategory[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<ApiError | null>(null)

  const fetchMainCategories = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await categoryService.getMainCategories()
      if(data.length > 0) {
        console.log("Main Categories Fetched:", data.length)
      }
      setMainCategories(data)
    } catch (err) {
      console.log("Main Categories Fetch Error:", err)

      setError(err as ApiError)
      setMainCategories([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMainCategories()
  }, [])

  return {
    mainCategories,
    loading,
    error,
    refetch: fetchMainCategories,
  }
}

/**
 * Custom hook for fetching subcategories (Tier 2)
 */
export function useSubCategories(mainCategoryId?: number): UseSubCategoriesResult {
  const [subCategories, setSubCategories] = useState<SubCategory[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<ApiError | null>(null)

  const fetchSubCategories = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await categoryService.getSubCategories(mainCategoryId)
      setSubCategories(data)
    } catch (err) {
      setError(err as ApiError)
      setSubCategories([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchSubCategories()
  }, [mainCategoryId])

  return {
    subCategories,
    loading,
    error,
    refetch: fetchSubCategories,
  }
}

/**
 * Custom hook for fetching category tree structure
 */
export function useCategoryTree(): UseCategoryTreeResult {
  const [tree, setTree] = useState<CategoryTree[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<ApiError | null>(null)

  const fetchCategoryTree = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await categoryService.getCategoryTree()
      setTree(data.tree)
    } catch (err) {
      setError(err as ApiError)
      setTree([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCategoryTree()
  }, [])

  return {
    tree,
    loading,
    error,
    refetch: fetchCategoryTree,
  }
}
