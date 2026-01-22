type Props = {
  brand?: {
    name: string
    logo?: string
  }
  materials: string[]
}

export default function ProductDetailsGrid({ brand, materials }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {brand && (
        <div className="bg-white dark:bg-plas-gray-800 light:bg-white border border-gray-200 dark:border-plas-gray-700 light:border-gray-200 rounded-brand-lg p-6 shadow-sm">
          <h3 className="font-bold text-gray-900 dark:text-white light:text-gray-900 mb-3 uppercase tracking-wider text-sm flex items-center gap-2">
            <svg
              className="w-4 h-4 text-plas-green-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
              />
            </svg>
            Brand
          </h3>
          <div className="flex items-center gap-3">
            {brand.logo && (
              <img
                src={brand.logo}
                alt={brand.name}
                className="w-12 h-12 object-contain"
              />
            )}
            <span className="text-gray-900 dark:text-white light:text-gray-900 font-medium">
              {brand.name}
            </span>
          </div>
        </div>
      )}

      {materials && materials.length > 0 && (
        <div className="bg-white dark:bg-plas-gray-800 light:bg-white border border-gray-200 dark:border-plas-gray-700 light:border-gray-200 rounded-brand-lg p-6 shadow-sm">
          <h3 className="font-bold text-gray-900 dark:text-white light:text-gray-900 mb-3 uppercase tracking-wider text-sm flex items-center gap-2">
            <svg
              className="w-4 h-4 text-plas-green-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
              />
            </svg>
            Materials
          </h3>
          <div className="flex flex-wrap gap-2">
            {materials.map((material, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-100 dark:bg-plas-gray-700 light:bg-gray-100 text-gray-700 dark:text-plas-gray-300 light:text-gray-700 rounded-brand-md text-sm"
              >
                {material}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
