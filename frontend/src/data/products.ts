import { Product, ProductImage, ProductVariant } from '../types/product'

/**
 * Mock Product Database
 * Comprehensive product data with categories, variants, and attributes
 */

export const mockProducts: Product[] = [
  {
    id: '1',
    sku: 'PVC-PIPE-001',
    name: 'PVC Pipe - Premium Grade',
    description: 'High-quality PVC pipe for plumbing and water supply systems. UV resistant, durable, and meets industry standards. Ideal for residential and commercial applications.',
    category: {
      tier1: 'Plastics',
      tier2: 'Pipes & Fittings',
      tier3: 'PVC Pipe'
    },
    price: 12.50,
    originalPrice: 15.00,
    currency: 'USD',
    stockQuantity: 150,
    stockStatus: 'in_stock',
    lowStockThreshold: 20,
    isNew: true,
    isOnSale: true,
    isFeatured: true,
    isBestseller: true,
    images: [
      { id: 'img1-1', url: '/placeholder-product.jpg', alt: 'PVC Pipe front view', isPrimary: true },
      { id: 'img1-2', url: '/placeholder-product.jpg', alt: 'PVC Pipe side view', isPrimary: false },
      { id: 'img1-3', url: '/placeholder-product.jpg', alt: 'PVC Pipe installation', isPrimary: false },
      { id: 'img1-4', url: '/placeholder-product.jpg', alt: 'PVC Pipe closeup', isPrimary: false }
    ],
    primaryImage: '/placeholder-product.jpg',
    hasVariants: true,
    variantType: 'Size',
    variants: [
      { id: 'v1-1', name: '1/2 inch', value: '0.5', sku: 'PVC-PIPE-001-05', price: 12.50, stockQuantity: 50, image: '/placeholder-product.jpg' },
      { id: 'v1-2', name: '3/4 inch', value: '0.75', sku: 'PVC-PIPE-001-075', price: 14.50, stockQuantity: 40, image: '/placeholder-product.jpg' },
      { id: 'v1-3', name: '1 inch', value: '1', sku: 'PVC-PIPE-001-1', price: 18.50, stockQuantity: 35 },
      { id: 'v1-4', name: '2 inch', value: '2', sku: 'PVC-PIPE-001-2', price: 28.50, stockQuantity: 25 }
    ],
    brand: 'PlasRubber Pro',
    weight: 2.5,
    dimensions: { length: 300, width: 5, height: 5, unit: 'cm' },
    material: 'PVC (Polyvinyl Chloride)',
    specifications: {
      'Pressure Rating': '150 PSI',
      'Temperature Range': '-10°C to 60°C',
      'Standard': 'ASTM D1785',
      'Color': 'White',
      'UV Resistant': 'Yes'
    },
    slug: 'pvc-pipe-premium-grade',
    tags: ['pvc', 'pipe', 'plumbing', 'water supply', 'industrial'],
    createdAt: new Date('2024-12-01'),
    updatedAt: new Date('2024-12-20')
  },
  {
    id: '2',
    sku: 'RUB-SHEET-001',
    name: 'Industrial Rubber Sheeting',
    description: 'Commercial-grade rubber sheeting for various industrial applications. Excellent resistance to abrasion, chemicals, and weathering.',
    category: {
      tier1: 'Rubbers',
      tier2: 'Sheeting & Rolls',
      tier3: 'Rubber Sheeting'
    },
    price: 25.00,
    currency: 'USD',
    stockQuantity: 8,
    stockStatus: 'low_stock',
    lowStockThreshold: 10,
    isNew: false,
    isOnSale: false,
    isFeatured: true,
    isBestseller: false,
    images: [
      { id: 'img2-1', url: '/placeholder-product.jpg', alt: 'Rubber Sheeting', isPrimary: true },
      { id: 'img2-2', url: '/placeholder-product.jpg', alt: 'Rubber Sheeting rolled', isPrimary: false },
      { id: 'img2-3', url: '/placeholder-product.jpg', alt: 'Rubber Sheeting texture', isPrimary: false }
    ],
    primaryImage: '/placeholder-product.jpg',
    hasVariants: true,
    variantType: 'Thickness',
    variants: [
      { id: 'v2-1', name: '3mm', value: '3', sku: 'RUB-SHEET-001-3', price: 25.00, stockQuantity: 8 },
      { id: 'v2-2', name: '5mm', value: '5', sku: 'RUB-SHEET-001-5', price: 32.00, stockQuantity: 12 },
      { id: 'v2-3', name: '10mm', value: '10', sku: 'RUB-SHEET-001-10', price: 45.00, stockQuantity: 5 }
    ],
    brand: 'PlasRubber Industrial',
    weight: 15.0,
    dimensions: { length: 200, width: 100, height: 0.5, unit: 'cm' },
    material: 'Natural Rubber (NR)',
    specifications: {
      'Hardness': '60 Shore A',
      'Tensile Strength': '15 MPa',
      'Elongation': '400%',
      'Temperature Range': '-30°C to 80°C',
      'Color': 'Black'
    },
    slug: 'industrial-rubber-sheeting',
    tags: ['rubber', 'sheeting', 'industrial', 'commercial'],
    createdAt: new Date('2024-10-15'),
    updatedAt: new Date('2024-12-18')
  },
  {
    id: '3',
    sku: 'VEE-BELT-001',
    name: 'Heavy Duty Vee Belt',
    description: 'Industrial V-belt for machinery and power transmission. High durability and excellent grip.',
    category: {
      tier1: 'Rubbers',
      tier2: 'Belts & Transmission',
      tier3: 'Vee & Fan Belts'
    },
    price: 9.99,
    originalPrice: 12.99,
    currency: 'USD',
    stockQuantity: 85,
    stockStatus: 'in_stock',
    lowStockThreshold: 15,
    isNew: false,
    isOnSale: true,
    isFeatured: false,
    isBestseller: true,
    images: [
      { id: 'img3-1', url: '/placeholder-product.jpg', alt: 'Vee Belt', isPrimary: true },
      { id: 'img3-2', url: '/placeholder-product.jpg', alt: 'Vee Belt detail', isPrimary: false }
    ],
    primaryImage: '/placeholder-product.jpg',
    hasVariants: true,
    variantType: 'Length',
    variants: [
      { id: 'v3-1', name: 'A42', value: 'A42', sku: 'VEE-BELT-001-A42', price: 9.99, stockQuantity: 30 },
      { id: 'v3-2', name: 'A47', value: 'A47', sku: 'VEE-BELT-001-A47', price: 10.99, stockQuantity: 25 },
      { id: 'v3-3', name: 'B52', value: 'B52', sku: 'VEE-BELT-001-B52', price: 12.99, stockQuantity: 20 },
      { id: 'v3-4', name: 'B58', value: 'B58', sku: 'VEE-BELT-001-B58', price: 13.99, stockQuantity: 10 }
    ],
    brand: 'PlasRubber Power',
    material: 'Rubber with Polyester Core',
    specifications: {
      'Type': 'Classical V-Belt',
      'Application': 'Industrial Machinery',
      'Temperature Range': '-30°C to 85°C'
    },
    slug: 'heavy-duty-vee-belt',
    tags: ['belt', 'vee belt', 'machinery', 'transmission'],
    createdAt: new Date('2024-09-01'),
    updatedAt: new Date('2024-12-15')
  },
  {
    id: '4',
    sku: 'CONV-BELT-001',
    name: 'Conveyor Belt System',
    description: 'Complete conveyor belt system for industrial material handling. Heavy-duty construction with excellent load capacity.',
    category: {
      tier1: 'Rubbers',
      tier2: 'Belts & Transmission',
      tier3: 'Conveyor Belts'
    },
    price: 45.00,
    currency: 'USD',
    stockQuantity: 0,
    stockStatus: 'pre_order',
    lowStockThreshold: 5,
    isNew: true,
    isOnSale: false,
    isFeatured: true,
    isBestseller: false,
    images: [
      { id: 'img4-1', url: '/placeholder-product.jpg', alt: 'Conveyor Belt', isPrimary: true },
      { id: 'img4-2', url: '/placeholder-product.jpg', alt: 'Conveyor Belt system', isPrimary: false },
      { id: 'img4-3', url: '/placeholder-product.jpg', alt: 'Conveyor Belt installation', isPrimary: false }
    ],
    primaryImage: '/placeholder-product.jpg',
    hasVariants: false,
    brand: 'PlasRubber Heavy Duty',
    weight: 50.0,
    material: 'Reinforced Rubber',
    specifications: {
      'Width': '500mm',
      'Ply Rating': '3-Ply',
      'Max Load': '200 kg/m',
      'Temperature Range': '-20°C to 90°C'
    },
    slug: 'conveyor-belt-system',
    tags: ['conveyor', 'belt', 'industrial', 'material handling'],
    createdAt: new Date('2024-12-10'),
    updatedAt: new Date('2024-12-20')
  },
  {
    id: '5',
    sku: 'ORING-SET-001',
    name: 'Professional O-Ring Set',
    description: 'Comprehensive O-ring set for automotive and industrial applications. 400-piece assortment in various sizes.',
    category: {
      tier1: 'Rubbers',
      tier2: 'Automotive & Sealing',
      tier3: 'Automotive Rubbers'
    },
    price: 15.99,
    currency: 'USD',
    stockQuantity: 45,
    stockStatus: 'in_stock',
    lowStockThreshold: 10,
    isNew: false,
    isOnSale: false,
    isFeatured: false,
    isBestseller: true,
    images: [
      { id: 'img5-1', url: '/placeholder-product.jpg', alt: 'O-Ring Set', isPrimary: true },
      { id: 'img5-2', url: '/placeholder-product.jpg', alt: 'O-Ring Set contents', isPrimary: false }
    ],
    primaryImage: '/placeholder-product.jpg',
    hasVariants: false,
    brand: 'PlasRubber Auto',
    weight: 0.8,
    material: 'Nitrile Rubber (NBR)',
    specifications: {
      'Pieces': '400',
      'Size Range': '3mm - 50mm',
      'Hardness': '70 Shore A',
      'Temperature Range': '-40°C to 120°C'
    },
    slug: 'professional-o-ring-set',
    tags: ['o-ring', 'sealing', 'automotive', 'assortment'],
    createdAt: new Date('2024-08-20'),
    updatedAt: new Date('2024-11-30')
  },
  {
    id: '6',
    sku: 'GASKET-MAT-001',
    name: 'High-Temp Gasket Material',
    description: 'Heat-resistant gasket material for high-temperature applications. Excellent sealing properties.',
    category: {
      tier1: 'Rubbers',
      tier2: 'Automotive & Sealing',
      tier3: 'Moulded Rubber and Plastics'
    },
    price: 18.50,
    currency: 'USD',
    stockQuantity: 30,
    stockStatus: 'in_stock',
    lowStockThreshold: 8,
    isNew: false,
    isOnSale: false,
    isFeatured: false,
    isBestseller: false,
    images: [
      { id: 'img6-1', url: '/placeholder-product.jpg', alt: 'Gasket Material', isPrimary: true }
    ],
    primaryImage: '/placeholder-product.jpg',
    hasVariants: true,
    variantType: 'Size',
    variants: [
      { id: 'v6-1', name: 'A4 Sheet', value: 'A4', sku: 'GASKET-MAT-001-A4', price: 18.50, stockQuantity: 30 },
      { id: 'v6-2', name: 'A3 Sheet', value: 'A3', sku: 'GASKET-MAT-001-A3', price: 28.50, stockQuantity: 15 }
    ],
    brand: 'PlasRubber Seal',
    material: 'Aramid Fiber Composite',
    specifications: {
      'Max Temperature': '450°C',
      'Thickness': '1.5mm',
      'Pressure Rating': '60 bar',
      'Color': 'Beige'
    },
    slug: 'high-temp-gasket-material',
    tags: ['gasket', 'sealing', 'high temperature'],
    createdAt: new Date('2024-07-10'),
    updatedAt: new Date('2024-10-25')
  }
]

// Helper function to get product by ID
export function getProductById(id: string): Product | undefined {
  return mockProducts.find(p => p.id === id)
}

// Helper function to get products by category
export function getProductsByCategory(tier1?: string, tier2?: string, tier3?: string): Product[] {
  return mockProducts.filter(p => {
    if (tier3) return p.category.tier3 === tier3
    if (tier2) return p.category.tier2 === tier2
    if (tier1) return p.category.tier1 === tier1
    return true
  })
}

// Get all unique categories
export function getAllCategories() {
  const tier1Set = new Set<string>()
  const tier2Set = new Set<string>()
  const tier3Set = new Set<string>()

  mockProducts.forEach(p => {
    tier1Set.add(p.category.tier1)
    tier2Set.add(p.category.tier2)
    tier3Set.add(p.category.tier3)
  })

  return {
    tier1: Array.from(tier1Set),
    tier2: Array.from(tier2Set),
    tier3: Array.from(tier3Set)
  }
}
