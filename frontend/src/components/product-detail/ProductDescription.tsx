type Props = {
  description: string
}

export default function ProductDescription({ description }: Props) {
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
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        Product Description
      </h3>
      <p className="text-gray-700 dark:text-plas-gray-300 light:text-gray-700 leading-relaxed">
        {description}
      </p>
    </div>
  )
}
