'use client'
import React from 'react'
import { useNotification } from '@/contexts/NotificationContext'
import NotificationToast from './NotificationToast'

/**
 * NotificationContainer Component
 * Container that displays all active notifications in a stack
 * Positioned at top-right corner (DataCamp style)
 */
export default function NotificationContainer() {
  const { notifications, dismiss } = useNotification()

  if (notifications.length === 0) {
    return null
  }

  return (
    <div
      className="fixed top-4 right-4 z-[9999] flex flex-col gap-3 pointer-events-none"
      aria-live="polite"
      aria-atomic="false"
    >
      {notifications.map((notification) => (
        <div key={notification.id} className="pointer-events-auto">
          <NotificationToast notification={notification} onDismiss={dismiss} />
        </div>
      ))}
    </div>
  )
}
