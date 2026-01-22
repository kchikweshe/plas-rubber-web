type Props = {
  currentStock: number
}

export default function StockIndicator({ currentStock }: Props) {
  return (
    <div className="bg-white dark:bg-plas-gray-800 light:bg-white border border-gray-200 dark:border-plas-gray-700 light:border-gray-200 rounded-brand-lg p-5 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <span className="font-bold text-gray-900 dark:text-white light:text-gray-900 text-base uppercase tracking-wide">
          Stock Availability
        </span>
        <span
          data-testid="stock-status"
          className={`font-bold text-base ${
            currentStock > 20
              ? 'text-plas-success'
              : currentStock > 5
              ? 'text-plas-warning'
              : 'text-plas-error'
          }`}
        >
          {currentStock > 0 ? `${currentStock} units` : 'Out of Stock'}
        </span>
      </div>
      {currentStock > 0 && currentStock <= 20 && (
        <div className="w-full bg-gray-200 dark:bg-plas-gray-700 light:bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all ${
              currentStock > 10 ? 'bg-plas-success' : 'bg-plas-warning'
            }`}
            style={{ width: `${Math.min((currentStock / 20) * 100, 100)}%` }}
          />
        </div>
      )}
    </div>
  )
}
