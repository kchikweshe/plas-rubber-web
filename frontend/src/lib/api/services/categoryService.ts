/**
 * Category Service Layer
 * Handles all category-related API requests
 * Updated for 3-table category structure (MainCategory > SubCategory > Category)
 */

import { apiClient } from '../client'

// Paginated response interface
interface PaginatedResponse<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

export interface MainCategory {
  id: number
  name: string
  slug: string
  description?: string
  created_at?: string
  updated_at?: string
}

export interface SubCategory {
  id: number
  name: string
  slug: string
  description?: string
  main_category: MainCategory
  main_category_id?: number
  created_at?: string
  updated_at?: string
}

export interface Category {
  id: number
  name: string
  slug: string
  description?: string
  subcategory: SubCategory
  subcategory_id?: number
  full_path?: string
  main_category?: MainCategory
  product_count?: number
  created_at?: string
  updated_at?: string
}

export interface CategoryTree {
  id: number
  name: string
  slug: string
  subcategories: {
    id: number
    name: string
    slug: string
    categories: {
      id: number
      name: string
      slug: string
    }[]
  }[]
}

export class CategoryService {
  private categoriesEndpoint = '/categories'
  private mainCategoriesEndpoint = '/main-categories'
  private subCategoriesEndpoint = '/subcategories'

  /**
   * Get all main categories (Tier 1)
   */
  async getMainCategories(): Promise<MainCategory[]> {
    const response = await apiClient.get<PaginatedResponse<MainCategory> | MainCategory[]>(`${this.mainCategoriesEndpoint}/`)
    // Handle both paginated and non-paginated responses
    return Array.isArray(response) ? response : response.results || []
  }

  /**
   * Get a single main category by ID
   */
  async getMainCategory(id: number): Promise<MainCategory> {
    return apiClient.get<MainCategory>(`${this.mainCategoriesEndpoint}/${id}/`)
  }

  /**
   * Get a main category by slug
   */
  async getMainCategoryBySlug(slug: string): Promise<MainCategory> {
    return apiClient.get<MainCategory>(`${this.mainCategoriesEndpoint}/${slug}/`)
  }

  /**
   * Get subcategories for a main category
   */
  async getSubCategoriesForMain(mainCategorySlug: string): Promise<SubCategory[]> {
    const response = await apiClient.get<PaginatedResponse<SubCategory> | SubCategory[]>(`${this.mainCategoriesEndpoint}/${mainCategorySlug}/subcategories/`)
    return Array.isArray(response) ? response : response.results || []
  }

  /**
   * Get all subcategories (Tier 2)
   */
  async getSubCategories(mainCategoryId?: number): Promise<SubCategory[]> {
    const url = mainCategoryId
      ? `${this.subCategoriesEndpoint}/?main_category=${mainCategoryId}`
      : `${this.subCategoriesEndpoint}/`
    const response = await apiClient.get<PaginatedResponse<SubCategory> | SubCategory[]>(url)
    // Handle both paginated and non-paginated responses
    return Array.isArray(response) ? response : response.results || []
  }

  /**
   * Get a single subcategory by ID
   */
  async getSubCategory(id: number): Promise<SubCategory> {
    return apiClient.get<SubCategory>(`${this.subCategoriesEndpoint}/${id}/`)
  }

  /**
   * Get a subcategory by slug
   */
  async getSubCategoryBySlug(slug: string): Promise<SubCategory> {
    return apiClient.get<SubCategory>(`${this.subCategoriesEndpoint}/${slug}/`)
  }

  /**
   * Get categories for a subcategory
   */
  async getCategoriesForSub(subCategorySlug: string): Promise<Category[]> {
    const response = await apiClient.get<PaginatedResponse<Category> | Category[]>(`${this.subCategoriesEndpoint}/${subCategorySlug}/categories/`)
    return Array.isArray(response) ? response : response.results || []
  }

  /**
   * Get all categories (Tier 3)
   */
  async getCategories(subcategoryId?: number, mainCategoryId?: number): Promise<Category[]> {
    let url = `${this.categoriesEndpoint}/`
    const params = new URLSearchParams()

    if (subcategoryId) {
      params.append('subcategory', subcategoryId.toString())
    } else if (mainCategoryId) {
      params.append('main_category', mainCategoryId.toString())
    }

    if (params.toString()) {
      url += `?${params.toString()}`
    }

    const response = await apiClient.get<PaginatedResponse<Category> | Category[]>(url)
    // Handle both paginated and non-paginated responses
    return Array.isArray(response) ? response : response.results || []
  }

  /**
   * Get a single category by ID
   */
  async getCategory(id: number): Promise<Category> {
    return apiClient.get<Category>(`${this.categoriesEndpoint}/${id}/`)
  }

  /**
   * Get a category by slug
   */
  async getCategoryBySlug(slug: string): Promise<Category> {
    return apiClient.get<Category>(`${this.categoriesEndpoint}/${slug}/`)
  }

  /**
   * Get full category hierarchy tree
   */
  async getCategoryTree(): Promise<{ tree: CategoryTree[] }> {
    return apiClient.get<{ tree: CategoryTree[] }>(`${this.categoriesEndpoint}/tree/`)
  }
}

export const categoryService = new CategoryService()
