type Props = {
  message?: string
  icon?: React.ReactNode
  fullScreen?: boolean
}

export default function Loading({
  message = 'Loading......',
  icon,
  fullScreen = true
}: Props) {
  const defaultIcon = (
    <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-gray-300 dark:border-plas-gray-700 light:border-gray-300 border-t-plas-green-500"></div>
  )

  const content = (
    <div className="text-center py-20">
      {icon || defaultIcon}
      <p className="mt-6 text-gray-600 dark:text-plas-gray-300 light:text-gray-600 text-lg">
        {message}
      </p>
    </div>
  )

  if (fullScreen) {
    return (
      <div className="bg-gray-50 dark:bg-plas-darker light:bg-gray-50 min-h-screen">
        <div className="max-w-[1920px] mx-auto px-6 lg:px-12 py-8">
          {content}
        </div>
      </div>
    )
  }

  return content
}
