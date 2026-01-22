'use client'

type Props = {
  productName: string
}

export default function SecondaryActions({ productName }: Props) {
  const handleWishlist = () => {
    // TODO: Implement wishlist functionality
    console.log('Add to wishlist:', productName)
  }

  const handleShare = () => {
    // TODO: Implement share functionality
    if (navigator.share) {
      navigator
        .share({
          title: productName,
          url: window.location.href,
        })
        .catch(() => {})
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href)
    }
  }

  return (
    <div className="flex gap-3">
      <button
        onClick={handleWishlist}
        className="flex-1 px-6 py-3 border border-gray-300 dark:border-plas-gray-600 light:border-gray-300 rounded-brand-lg hover:bg-gray-50 dark:hover:bg-plas-gray-700 light:hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 text-gray-700 dark:text-plas-gray-300 light:text-gray-700"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
        Wishlist
      </button>
      <button
        onClick={handleShare}
        className="flex-1 px-6 py-3 border border-gray-300 dark:border-plas-gray-600 light:border-gray-300 rounded-brand-lg hover:bg-gray-50 dark:hover:bg-plas-gray-700 light:hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 text-gray-700 dark:text-plas-gray-300 light:text-gray-700"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
          />
        </svg>
        Share
      </button>
    </div>
  )
}
