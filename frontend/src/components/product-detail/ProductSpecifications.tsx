type Props = {
  specifications: Array<{ key: string; value: string }>
}

export default function ProductSpecifications({ specifications }: Props) {
  if (!specifications || specifications.length === 0) return null

  return (
    <div className="bg-white dark:bg-plas-gray-800 light:bg-white border border-gray-200 dark:border-plas-gray-700 light:border-gray-200 rounded-brand-lg p-6 shadow-sm">
      <h3 className="font-bold text-gray-900 dark:text-white light:text-gray-900 mb-4 uppercase tracking-wider text-base flex items-center gap-2">
        <svg
          className="w-5 h-5 text-plas-green-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
        Technical Specifications
      </h3>
      <div className="space-y-3">
        {specifications.map((spec, index) => (
          <div
            key={index}
            className="grid grid-cols-2 gap-4 py-2 border-b border-gray-100 dark:border-plas-gray-700 light:border-gray-100 last:border-b-0"
          >
            <span className="font-medium text-gray-700 dark:text-plas-gray-400 light:text-gray-700">
              {spec.key}
            </span>
            <span className="text-gray-900 dark:text-white light:text-gray-900">
              {spec.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
