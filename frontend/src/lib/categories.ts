/**
 * Legacy category type - deprecated, use types from lib/api/services/categoryService.ts instead
 * This file contains mock data and will be replaced with API calls
 */
export type Category = {
  id: string
  name: string
  slug: string
  description: string
}

export type MainCategory = {
  id: number
  name: string
  slug: string
  description?: string
}

export type SubCategory = {
  id: number
  name: string
  slug: string
  description?: string
  main_category: MainCategory
}

export type CategoryFull = {
  id: number
  name: string
  slug: string
  description?: string
  subcategory: SubCategory
  full_path?: string
}

export const categories: Category[] = [
  {
    id: '1',
    name: 'PVC Pipe',
    slug: 'pvc-pipe',
    description: 'High-quality PVC pipes for plumbing and construction'
  },
  {
    id: '2',
    name: 'Vee & Fan Belts',
    slug: 'vee-fan-belts',
    description: 'Industrial belts for machinery and automotive applications'
  },
  {
    id: '3',
    name: 'Rubber Sheeting',
    slug: 'rubber-sheeting',
    description: 'Flexible rubber sheets for various industrial uses'
  },
  {
    id: '4',
    name: 'Pipes',
    slug: 'pipes',
    description: 'Comprehensive range of industrial pipes'
  },
  {
    id: '5',
    name: 'Automotive Rubbers',
    slug: 'automotive-rubbers',
    description: 'Specialized rubber products for automotive industry'
  },
  {
    id: '6',
    name: 'Plumbing',
    slug: 'plumbing',
    description: 'Complete plumbing solutions and materials'
  },
  {
    id: '7',
    name: 'Conveyor Belts',
    slug: 'conveyor-belts',
    description: 'Heavy-duty conveyor belts for industrial operations'
  },
  {
    id: '8',
    name: 'Moulded Rubber and Plastics',
    slug: 'moulded-rubber-plastics',
    description: 'Custom moulded rubber and plastic components'
  }
]

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find(cat => cat.slug === slug)
}

export function getCategoryById(id: string): Category | undefined {
  return categories.find(cat => cat.id === id)
}
