/**
 * Mock Product Data for Playwright Tests
 */

import type { Product } from '../../src/types/product'

export const mockMainCategory = {
  id: 1,
  name: 'Plastic & Rubber',
  slug: 'plastic-rubber',
  description: 'Industrial plastic and rubber products',
}

export const mockSubCategory = {
  id: 1,
  name: 'Pipes',
  slug: 'pipes',
  description: 'Various types of industrial pipes',
  main_category: mockMainCategory,
}

export const mockCategory = {
  id: 1,
  name: 'PVC Pipes',
  slug: 'pvc-pipes',
  description: 'High-quality PVC pipes',
  subcategory: mockSubCategory,
  full_path: 'Plastic & Rubber > Pipes > PVC Pipes',
  main_category: mockMainCategory,
}

export const mockProducts: Product[] = [
  {
    id: '1',
    sku: 'PVC-001',
    name: 'PVC Pipe 2 inch',
    description: 'High-quality 2-inch PVC pipe suitable for plumbing and construction',
    category: mockCategory,
    price: 25.99,
    originalPrice: 29.99,
    currency: 'USD',
    stockQuantity: 150,
    stockStatus: 'in_stock',
    lowStockThreshold: 20,
    isNew: true,
    isOnSale: true,
    isFeatured: true,
    isBestseller: false,
    images: [
      {
        id: '1',
        url: '/images/pvc-pipe-2inch.jpg',
        alt: 'PVC Pipe 2 inch',
        isPrimary: true,
      },
    ],
    primaryImage: '/images/pvc-pipe-2inch.jpg',
    hasVariants: true,
    variants: [
      {
        id: '1',
        name: '1 meter',
        value: '1m',
        sku: 'PVC-001-1M',
        price: 25.99,
        stockQuantity: 150,
        image: '/images/pvc-pipe-2inch-1m.jpg',
      },
      {
        id: '2',
        name: '2 meters',
        value: '2m',
        sku: 'PVC-001-2M',
        price: 45.99,
        stockQuantity: 80,
        image: '/images/pvc-pipe-2inch-2m.jpg',
      },
    ],
    variantType: 'Length',
    brand: 'PlasRubber',
    weight: 1.5,
    dimensions: {
      length: 100,
      width: 5,
      height: 5,
      unit: 'cm',
    },
    material: 'PVC',
    specifications: [
      { id: 1, key: 'Diameter', value: '2 inches', display_order: 1 },
      { id: 2, key: 'Material', value: 'PVC', display_order: 2 },
      { id: 3, key: 'Pressure Rating', value: '150 PSI', display_order: 3 },
      { id: 4, key: 'Temperature Range', value: '-10°C to 60°C', display_order: 4 },
    ],
    slug: 'pvc-pipe-2-inch',
    tags: ['pvc', 'pipe', 'plumbing', 'construction'],
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-20'),
  },
  {
    id: '2',
    sku: 'RB-SHEET-001',
    name: 'Industrial Rubber Sheet',
    description: 'Heavy-duty rubber sheeting for industrial applications',
    category: {
      id: 2,
      name: 'Rubber Sheeting',
      slug: 'rubber-sheeting',
      description: 'Industrial rubber sheets',
      subcategory: {
        id: 2,
        name: 'Sheeting',
        slug: 'sheeting',
        description: 'Various sheeting materials',
        main_category: mockMainCategory,
      },
      full_path: 'Plastic & Rubber > Sheeting > Rubber Sheeting',
      main_category: mockMainCategory,
    },
    price: 89.99,
    currency: 'USD',
    stockQuantity: 45,
    stockStatus: 'in_stock',
    lowStockThreshold: 10,
    isNew: false,
    isOnSale: false,
    isFeatured: true,
    isBestseller: true,
    images: [
      {
        id: '2',
        url: '/images/rubber-sheet.jpg',
        alt: 'Industrial Rubber Sheet',
        isPrimary: true,
      },
    ],
    primaryImage: '/images/rubber-sheet.jpg',
    hasVariants: false,
    brand: 'PlasRubber',
    weight: 5.0,
    material: 'Natural Rubber',
    specifications: [
      { id: 5, key: 'Thickness', value: '5mm', display_order: 1 },
      { id: 6, key: 'Size', value: '1m x 1m', display_order: 2 },
      { id: 7, key: 'Hardness', value: '60 Shore A', display_order: 3 },
      { id: 8, key: 'Temperature Range', value: '-40°C to 80°C', display_order: 4 },
    ],
    slug: 'industrial-rubber-sheet',
    tags: ['rubber', 'sheet', 'industrial'],
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-18'),
  },
  {
    id: '3',
    sku: 'BELT-VEE-001',
    name: 'V-Belt Industrial Grade',
    description: 'High-performance V-belt for industrial machinery',
    category: {
      id: 3,
      name: 'V-Belts',
      slug: 'v-belts',
      description: 'Industrial V-belts',
      subcategory: {
        id: 3,
        name: 'Belts',
        slug: 'belts',
        description: 'Various industrial belts',
        main_category: mockMainCategory,
      },
      full_path: 'Plastic & Rubber > Belts > V-Belts',
      main_category: mockMainCategory,
    },
    price: 15.50,
    currency: 'USD',
    stockQuantity: 5,
    stockStatus: 'low_stock',
    lowStockThreshold: 10,
    isNew: false,
    isOnSale: false,
    isFeatured: false,
    isBestseller: true,
    images: [
      {
        id: '3',
        url: '/images/v-belt.jpg',
        alt: 'V-Belt Industrial Grade',
        isPrimary: true,
      },
    ],
    primaryImage: '/images/v-belt.jpg',
    hasVariants: true,
    variants: [
      {
        id: '3',
        name: 'A-Type',
        value: 'A',
        sku: 'BELT-VEE-001-A',
        price: 15.50,
        stockQuantity: 5,
      },
      {
        id: '4',
        name: 'B-Type',
        value: 'B',
        sku: 'BELT-VEE-001-B',
        price: 18.50,
        stockQuantity: 8,
      },
    ],
    variantType: 'Type',
    brand: 'PlasRubber',
    weight: 0.3,
    material: 'Rubber',
    specifications: [
      { id: 9, key: 'Width', value: '13mm', display_order: 1 },
      { id: 10, key: 'Length', value: '1000mm', display_order: 2 },
      { id: 11, key: 'Type', value: 'A-Type', display_order: 3 },
    ],
    slug: 'v-belt-industrial-grade',
    tags: ['belt', 'v-belt', 'machinery'],
    createdAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-01-19'),
  },
]

// API Response format
export const mockProductsApiResponse = {
  count: mockProducts.length,
  next: null,
  previous: null,
  results: mockProducts,
}

export const mockSingleProduct = mockProducts[0]

// Category API responses
export const mockCategoriesApiResponse = [
  mockCategory,
  {
    id: 2,
    name: 'Rubber Sheeting',
    slug: 'rubber-sheeting',
    description: 'Industrial rubber sheets',
    subcategory: {
      id: 2,
      name: 'Sheeting',
      slug: 'sheeting',
      description: 'Various sheeting materials',
      main_category: mockMainCategory,
    },
    full_path: 'Plastic & Rubber > Sheeting > Rubber Sheeting',
    main_category: mockMainCategory,
  },
]

export const mockCategoryTreeApiResponse = {
  tree: [
    {
      id: 1,
      name: 'Plastic & Rubber',
      slug: 'plastic-rubber',
      subcategories: [
        {
          id: 1,
          name: 'Pipes',
          slug: 'pipes',
          categories: [
            { id: 1, name: 'PVC Pipes', slug: 'pvc-pipes' },
            { id: 4, name: 'Steel Pipes', slug: 'steel-pipes' },
          ],
        },
        {
          id: 2,
          name: 'Sheeting',
          slug: 'sheeting',
          categories: [
            { id: 2, name: 'Rubber Sheeting', slug: 'rubber-sheeting' },
          ],
        },
        {
          id: 3,
          name: 'Belts',
          slug: 'belts',
          categories: [
            { id: 3, name: 'V-Belts', slug: 'v-belts' },
          ],
        },
      ],
    },
  ],
}
