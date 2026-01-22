import Link from 'next/link'
import { Product } from '@/types/product'

type Props = {
  product: Product
}

export default function ProductBreadcrumb({ product }: Props) {
  return (
    <div className="max-w-[1920px] mx-auto px-6 lg:px-12 py-6">
      <nav className="flex items-center gap-2 text-sm text-gray-600 dark:text-plas-gray-400 light:text-gray-600">
        <Link href="/" className="hover:text-plas-green-500 transition-colors font-medium">
          Home
        </Link>
        <span>/</span>
        <Link href="/products" className="hover:text-plas-green-500 transition-colors font-medium">
          Products
        </Link>
        <span>/</span>
        <Link
          href={`/category/${product.category.name}`}
          className="hover:text-plas-green-500 transition-colors font-medium"
        >
          {product.category.name}
        </Link>
        <span>/</span>
        <span className="text-gray-900 dark:text-white light:text-gray-900 font-semibold">
          {product.name}
        </span>
      </nav>
    </div>
  )
}
