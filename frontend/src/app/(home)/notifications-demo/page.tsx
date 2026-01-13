'use client'
import React from 'react'
import { useNotification } from '@/contexts/NotificationContext'
import PageContainer from '@/components/PageContainer'
import Breadcrumb from '@/components/Breadcrumb'

/**
 * Notifications Demo Page
 * Showcases all notification types and features
 */
export default function NotificationsDemoPage() {
  const { success, error, warning, info, show } = useNotification()

  const handleSuccess = () => {
    success('Order placed successfully!', {
      duration: 5000,
      link: {
        label: 'View Order',
        href: '/orders/123'
      }
    })
  }

  const handleError = () => {
    error('Failed to process payment. Please try again.', {
      duration: 7000,
      action: {
        label: 'Retry',
        onClick: () => console.log('Retrying payment...')
      }
    })
  }

  const handleWarning = () => {
    warning('Your session will expire in 5 minutes.', {
      duration: 6000,
      action: {
        label: 'Extend',
        onClick: () => console.log('Extending session...')
      }
    })
  }

  const handleInfo = () => {
    info('New products have been added to our catalog.', {
      duration: 5000,
      link: {
        label: 'Browse',
        href: '/products'
      }
    })
  }

  const handleWithAction = () => {
    show('Your cart has been updated.', 'info', {
      duration: 5000,
      action: {
        label: 'Undo',
        onClick: () => console.log('Undoing action...')
      },
      link: {
        label: 'View Cart',
        href: '/cart'
      }
    })
  }

  const handlePersistent = () => {
    error('Critical error: Unable to connect to server.', {
      duration: 0, // Won't auto-dismiss
      action: {
        label: 'Reconnect',
        onClick: () => console.log('Reconnecting...')
      }
    })
  }

  const handleMultiple = () => {
    success('Item 1 added to cart')
    setTimeout(() => success('Item 2 added to cart'), 500)
    setTimeout(() => success('Item 3 added to cart'), 1000)
    setTimeout(() => info('You have 3 items in your cart'), 1500)
  }

  const handleLongMessage = () => {
    warning(
      'This is a longer notification message to demonstrate how the notification toast handles text wrapping and maintains readability with longer content.',
      {
        duration: 8000,
        action: {
          label: 'Dismiss',
          onClick: () => console.log('Dismissed')
        }
      }
    )
  }

  return (
    <PageContainer>
      {/* Breadcrumb */}
      <div className="max-w-[1920px] mx-auto px-6 lg:px-12 py-6">
        <Breadcrumb items={[{ label: 'Notifications Demo', active: true }]} />
      </div>

      <div className="max-w-4xl mx-auto py-12 px-6">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Notification System Demo
        </h1>
        <p className="text-gray-600 dark:text-plas-gray-400 mb-12">
          Click the buttons below to test different notification types and features.
        </p>

        <div className="space-y-12">
          {/* Basic Types */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Basic Notification Types
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <button
                onClick={handleSuccess}
                className="px-6 py-4 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition-colors shadow-md hover:shadow-lg"
              >
                Success
              </button>
              <button
                onClick={handleError}
                className="px-6 py-4 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors shadow-md hover:shadow-lg"
              >
                Error
              </button>
              <button
                onClick={handleWarning}
                className="px-6 py-4 bg-yellow-500 text-white rounded-lg font-semibold hover:bg-yellow-600 transition-colors shadow-md hover:shadow-lg"
              >
                Warning
              </button>
              <button
                onClick={handleInfo}
                className="px-6 py-4 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors shadow-md hover:shadow-lg"
              >
                Info
              </button>
            </div>
          </section>

          {/* Advanced Features */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Advanced Features
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                onClick={handleWithAction}
                className="px-6 py-4 bg-plas-green-500 text-white rounded-lg font-semibold hover:bg-plas-green-600 transition-colors shadow-md hover:shadow-lg text-left"
              >
                <div className="font-bold mb-1">With Action & Link</div>
                <div className="text-sm opacity-90">
                  Shows both action button and link
                </div>
              </button>
              <button
                onClick={handlePersistent}
                className="px-6 py-4 bg-gray-700 text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors shadow-md hover:shadow-lg text-left"
              >
                <div className="font-bold mb-1">Persistent</div>
                <div className="text-sm opacity-90">
                  Won't auto-dismiss (manual close only)
                </div>
              </button>
              <button
                onClick={handleMultiple}
                className="px-6 py-4 bg-purple-500 text-white rounded-lg font-semibold hover:bg-purple-600 transition-colors shadow-md hover:shadow-lg text-left"
              >
                <div className="font-bold mb-1">Multiple Notifications</div>
                <div className="text-sm opacity-90">
                  Trigger several notifications in sequence
                </div>
              </button>
              <button
                onClick={handleLongMessage}
                className="px-6 py-4 bg-orange-500 text-white rounded-lg font-semibold hover:bg-orange-600 transition-colors shadow-md hover:shadow-lg text-left"
              >
                <div className="font-bold mb-1">Long Message</div>
                <div className="text-sm opacity-90">
                  Test with longer text content
                </div>
              </button>
            </div>
          </section>

          {/* Features List */}
          <section className="bg-white dark:bg-plas-gray-800 border border-gray-200 dark:border-plas-gray-700 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Features
            </h2>
            <ul className="space-y-3 text-gray-700 dark:text-plas-gray-300">
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-plas-green-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span><strong>4 notification types:</strong> Success (green), Error (red), Warning (yellow), Info (blue)</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-plas-green-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span><strong>Auto-dismiss with progress bar:</strong> Visual countdown indicator</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-plas-green-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span><strong>Optional action buttons:</strong> Execute actions directly from notifications</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-plas-green-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span><strong>Optional links:</strong> Navigate to relevant pages</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-plas-green-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span><strong>Stacked display:</strong> Multiple notifications display in a clean stack</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-plas-green-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span><strong>Smooth animations:</strong> Enter/exit transitions for polish</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-plas-green-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span><strong>Theme support:</strong> Works in light and dark modes</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-plas-green-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span><strong>OOP architecture:</strong> Clean, maintainable code using classes</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-plas-green-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span><strong>Context API:</strong> Global state management for notifications</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-plas-green-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span><strong>Accessibility:</strong> ARIA labels for screen readers</span>
              </li>
            </ul>
          </section>

          {/* Usage Example */}
          <section className="bg-gray-50 dark:bg-plas-gray-900 border border-gray-200 dark:border-plas-gray-700 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Usage Example
            </h2>
            <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg overflow-x-auto text-sm">
{`import { useNotification } from '@/contexts/NotificationContext'

function MyComponent() {
  const { success, error, warning, info } = useNotification()

  const handleSave = async () => {
    try {
      await saveData()
      success('Data saved successfully!', {
        link: { label: 'View', href: '/data' }
      })
    } catch (err) {
      error('Failed to save data', {
        action: {
          label: 'Retry',
          onClick: handleSave
        }
      })
    }
  }

  return <button onClick={handleSave}>Save</button>
}`}
            </pre>
          </section>
        </div>
      </div>
    </PageContainer>
  )
}
