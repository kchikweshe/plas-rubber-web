import { Product, getStockStatusLabel } from '@/types/product'

type Props = {
  product: Product
  currentSKU: string
}

export default function ProductTitle({ product, currentSKU }: Props) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <span className="px-4 py-2 bg-plas-green-500/20 text-plas-green-400 rounded-brand text-sm font-bold uppercase tracking-wider border border-plas-green-500/50">
          {product.category.name}
        </span>
        {product.stockStatus !== 'in_stock' && (
          <span
            className={`px-4 py-2 rounded-brand text-sm font-bold uppercase tracking-wider ${
              product.stockStatus === 'low_stock'
                ? 'bg-plas-warning/20 text-plas-warning border border-plas-warning/50'
                : product.stockStatus === 'out_of_stock'
                ? 'bg-plas-gray-700 text-plas-gray-300 border border-plas-gray-600'
                : 'bg-plas-green-500/20 text-plas-green-400 border border-plas-green-500/50'
            }`}
          >
            {getStockStatusLabel(product.stockStatus)}
          </span>
        )}
      </div>
      <h1
        data-testid="product-name"
        className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white light:text-gray-900 mb-4 leading-tight"
      >
        {product.name}
      </h1>
      <p className="text-gray-600 dark:text-plas-gray-400 light:text-gray-600 text-sm uppercase tracking-wider">
        SKU:{' '}
        <span className="font-mono font-semibold text-plas-green-500 dark:text-plas-green-400 light:text-plas-green-600">
          {currentSKU}
        </span>
      </p>
    </div>
  )
}
