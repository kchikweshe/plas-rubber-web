'use client'

type Props = {
  quantity: number
  currentStock: number
  onQuantityChange: (quantity: number) => void
}

export default function QuantitySelector({ quantity, currentStock, onQuantityChange }: Props) {
  return (
    <div className="bg-white dark:bg-plas-gray-800 light:bg-white border border-gray-200 dark:border-plas-gray-700 light:border-gray-200 rounded-brand-lg p-5 shadow-sm">
      <label className="block font-bold text-gray-900 dark:text-white light:text-gray-900 mb-4 uppercase tracking-wider text-base">
        Quantity:
      </label>
      <div className="flex items-center gap-4">
        <button
          onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
          className="w-12 h-12 bg-gray-200 dark:bg-plas-gray-700 light:bg-gray-200 hover:bg-plas-green-500 text-gray-900 dark:text-white light:text-gray-900 hover:text-white rounded-brand font-bold text-xl transition-all"
        >
          -
        </button>
        <input
          type="number"
          value={quantity}
          onChange={(e) =>
            onQuantityChange(Math.max(1, Math.min(currentStock, parseInt(e.target.value) || 1)))
          }
          className="w-20 h-12 text-center bg-gray-50 dark:bg-plas-gray-900 light:bg-gray-50 border-2 border-gray-300 dark:border-plas-gray-700 light:border-gray-300 rounded-brand text-gray-900 dark:text-white light:text-gray-900 font-bold text-xl focus:outline-none focus:border-plas-green-500"
          min="1"
          max={currentStock}
        />
        <button
          onClick={() => onQuantityChange(Math.min(currentStock, quantity + 1))}
          disabled={quantity >= currentStock}
          className="w-12 h-12 bg-gray-200 dark:bg-plas-gray-700 light:bg-gray-200 hover:bg-plas-green-500 text-gray-900 dark:text-white light:text-gray-900 hover:text-white rounded-brand font-bold text-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          +
        </button>
        <span className="text-gray-600 dark:text-plas-gray-400 light:text-gray-600 ml-2 text-sm">
          Max: <span className="font-bold text-gray-900 dark:text-white light:text-gray-900">{currentStock}</span>
        </span>
      </div>
    </div>
  )
}
