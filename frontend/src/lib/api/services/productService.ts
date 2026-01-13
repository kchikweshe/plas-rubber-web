/**
 * Product Service Layer
 * Handles all product-related API requests
 */

import { apiClient } from '../client'
import type { Product, ProductVariant } from '@/lib/types'

export interface ProductFilters {
  category?: number | string
  search?: string
  min_price?: number
  max_price?: number
  in_stock?: boolean
  is_featured?: boolean
  ordering?: string
  page?: number
  page_size?: number
}

export interface PaginatedResponse<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

export class ProductService {
  private baseEndpoint = '/products'

  /**
   * Get all products with optional filters
   */
  async getProducts(filters?: ProductFilters): Promise<PaginatedResponse<Product>> {
    const params: Record<string, string | number | boolean> = {}

    if (filters) {
      if (filters.category) params.category = filters.category
      if (filters.search) params.search = filters.search
      if (filters.min_price) params.min_price = filters.min_price
      if (filters.max_price) params.max_price = filters.max_price
      if (filters.in_stock !== undefined) params.in_stock = filters.in_stock
      if (filters.is_featured !== undefined) params.is_featured = filters.is_featured
      if (filters.ordering) params.ordering = filters.ordering
      if (filters.page) params.page = filters.page
      if (filters.page_size) params.page_size = filters.page_size
    }

    return apiClient.get<PaginatedResponse<Product>>(`${this.baseEndpoint}/`, params)
  }

  /**
   * Get a single product by ID
   */
  async getProduct(id: number): Promise<Product> {
    return apiClient.get<Product>(`${this.baseEndpoint}/${id}/`)
  }

  /**
   * Get featured products
   */
  async getFeaturedProducts(limit?: number): Promise<PaginatedResponse<Product>> {
    return this.getProducts({
      is_featured: true,
      page_size: limit || 8,
    })
  }

  /**
   * Search products
   */
  async searchProducts(query: string, filters?: Omit<ProductFilters, 'search'>): Promise<PaginatedResponse<Product>> {
    return this.getProducts({
      ...filters,
      search: query,
    })
  }

  /**
   * Get products by category
   */
  async getProductsByCategory(categoryId: number | string, filters?: Omit<ProductFilters, 'category'>): Promise<PaginatedResponse<Product>> {
    return this.getProducts({
      ...filters,
      category: categoryId,
    })
  }

  /**
   * Get new arrivals (recently created products)
   */
  async getNewArrivals(limit?: number): Promise<PaginatedResponse<Product>> {
    return this.getProducts({
      ordering: '-created_at',
      page_size: limit || 8,
    })
  }

  /**
   * Get best sellers (most popular products)
   */
  async getBestSellers(limit?: number): Promise<PaginatedResponse<Product>> {
    return this.getProducts({
      ordering: '-popularity',
      page_size: limit || 8,
    })
  }
}

export const productService = new ProductService()
