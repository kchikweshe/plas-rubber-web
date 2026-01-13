'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { Notification } from '@/types/notification'

interface NotificationToastProps {
  notification: Notification
  onDismiss: (id: string) => void
}

/**
 * NotificationToast Component
 * Sleek, clean toast notification inspired by DataCamp design
 */
export default function NotificationToast({ notification, onDismiss }: NotificationToastProps) {
  const [isExiting, setIsExiting] = useState(false)
  const [progress, setProgress] = useState(100)
  const colors = notification.getColorScheme()

  // Progress bar animation for auto-dismiss
  useEffect(() => {
    if (!notification.shouldAutoDismiss()) return

    const startTime = Date.now()
    const duration = notification.duration

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime
      const remaining = Math.max(0, 100 - (elapsed / duration) * 100)
      setProgress(remaining)

      if (remaining === 0) {
        clearInterval(interval)
      }
    }, 16) // ~60fps

    return () => clearInterval(interval)
  }, [notification])

  const handleDismiss = () => {
    setIsExiting(true)
    setTimeout(() => {
      onDismiss(notification.id)
    }, 300) // Match animation duration
  }

  const handleActionClick = () => {
    if (notification.action) {
      notification.action.onClick()
      handleDismiss()
    }
  }

  return (
    <div
      className={`
        relative overflow-hidden rounded-lg border shadow-lg backdrop-blur-sm
        ${colors.bg} ${colors.border}
        transition-all duration-300 ease-out
        ${isExiting ? 'opacity-0 translate-x-full scale-95' : 'opacity-100 translate-x-0 scale-100'}
        hover:shadow-xl
        min-w-[320px] max-w-[480px]
      `}
      role="alert"
      aria-live="polite"
    >
      {/* Progress Bar */}
      {notification.shouldAutoDismiss() && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-gray-200/30 dark:bg-gray-700/30">
          <div
            className={`h-full transition-all duration-100 ease-linear ${
              notification.type === 'success'
                ? 'bg-green-500'
                : notification.type === 'error'
                ? 'bg-red-500'
                : notification.type === 'warning'
                ? 'bg-yellow-500'
                : 'bg-blue-500'
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      <div className="flex items-start gap-3 p-4 pt-5">
        {/* Icon */}
        <div className={`flex-shrink-0 ${colors.icon}`}>
          {notification.type === 'success' && (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          )}
          {notification.type === 'error' && (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          )}
          {notification.type === 'warning' && (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          )}
          {notification.type === 'info' && (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          )}
        </div>

        {/* Message */}
        <div className="flex-1 min-w-0">
          <p className={`text-sm font-medium leading-relaxed ${colors.text}`}>
            {notification.message}
          </p>

          {/* Action Button or Link at bottom left */}
          {(notification.action || notification.link) && (
            <div className="flex items-center gap-3 mt-3">
              {notification.action && (
                <button
                  onClick={handleActionClick}
                  className={`
                    text-xs font-semibold px-3 py-1.5 rounded-md
                    transition-all duration-200
                    ${
                      notification.type === 'success'
                        ? 'bg-green-600 hover:bg-green-700 text-white'
                        : notification.type === 'error'
                        ? 'bg-red-600 hover:bg-red-700 text-white'
                        : notification.type === 'warning'
                        ? 'bg-yellow-600 hover:bg-yellow-700 text-white'
                        : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }
                    shadow-sm hover:shadow-md
                  `}
                >
                  {notification.action.label}
                </button>
              )}

              {notification.link && (
                <Link
                  href={notification.link.href}
                  onClick={handleDismiss}
                  className={`
                    text-xs font-semibold underline-offset-2
                    hover:underline transition-colors
                    ${colors.icon}
                  `}
                >
                  {notification.link.label}
                </Link>
              )}
            </div>
          )}
        </div>

        {/* Link or Dismiss at top right */}
        <div className="flex-shrink-0 flex items-center gap-2">
          {/* Dismiss Button */}
          {notification.dismissible && (
            <button
              onClick={handleDismiss}
              className={`
                ${colors.text} opacity-50 hover:opacity-100
                transition-opacity duration-200
                p-1 rounded hover:bg-black/5 dark:hover:bg-white/5
              `}
              aria-label="Dismiss notification"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
