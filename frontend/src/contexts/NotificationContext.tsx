'use client'
import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react'
import {
  Notification,
  NotificationManager,
  NotificationConfig,
  NotificationType,
  NotificationAction,
  NotificationLink,
} from '../types/notification'

/**
 * Notification Context Interface
 */
interface NotificationContextType {
  notifications: Notification[]
  show: (
    message: string,
    type?: NotificationType,
    options?: {
      duration?: number
      action?: NotificationAction
      link?: NotificationLink
      dismissible?: boolean
    }
  ) => string
  success: (message: string, options?: Omit<NotificationConfig, 'id' | 'message' | 'type'>) => string
  error: (message: string, options?: Omit<NotificationConfig, 'id' | 'message' | 'type'>) => string
  warning: (message: string, options?: Omit<NotificationConfig, 'id' | 'message' | 'type'>) => string
  info: (message: string, options?: Omit<NotificationConfig, 'id' | 'message' | 'type'>) => string
  dismiss: (id: string) => void
  clear: () => void
}

/**
 * Create Notification Context
 */
const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

/**
 * Notification Provider Component
 */
export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const managerRef = useRef<NotificationManager>(new NotificationManager())
  const timersRef = useRef<Map<string, NodeJS.Timeout>>(new Map())

  // Subscribe to notification manager updates
  useEffect(() => {
    const manager = managerRef.current
    const unsubscribe = manager.subscribe((updatedNotifications) => {
      setNotifications(updatedNotifications)
    })

    return () => {
      unsubscribe()
      // Clear all timers on unmount
      timersRef.current.forEach((timer) => clearTimeout(timer))
      timersRef.current.clear()
    }
  }, [])

  /**
   * Setup auto-dismiss timer for notification
   */
  const setupAutoDismiss = useCallback((notification: Notification) => {
    if (notification.shouldAutoDismiss()) {
      const timer = setTimeout(() => {
        managerRef.current.remove(notification.id)
        timersRef.current.delete(notification.id)
      }, notification.duration)

      timersRef.current.set(notification.id, timer)
    }
  }, [])

  /**
   * Show a notification
   */
  const show = useCallback(
    (
      message: string,
      type: NotificationType = 'info',
      options?: {
        duration?: number
        action?: NotificationAction
        link?: NotificationLink
        dismissible?: boolean
      }
    ): string => {
      const id = managerRef.current.add({
        message,
        type,
        ...options,
      })

      const notification = managerRef.current.getAll().find((n) => n.id === id)
      if (notification) {
        setupAutoDismiss(notification)
      }

      return id
    },
    [setupAutoDismiss]
  )

  /**
   * Show success notification
   */
  const success = useCallback(
    (message: string, options?: Omit<NotificationConfig, 'id' | 'message' | 'type'>): string => {
      return show(message, 'success', options)
    },
    [show]
  )

  /**
   * Show error notification
   */
  const error = useCallback(
    (message: string, options?: Omit<NotificationConfig, 'id' | 'message' | 'type'>): string => {
      return show(message, 'error', options)
    },
    [show]
  )

  /**
   * Show warning notification
   */
  const warning = useCallback(
    (message: string, options?: Omit<NotificationConfig, 'id' | 'message' | 'type'>): string => {
      return show(message, 'warning', options)
    },
    [show]
  )

  /**
   * Show info notification
   */
  const info = useCallback(
    (message: string, options?: Omit<NotificationConfig, 'id' | 'message' | 'type'>): string => {
      return show(message, 'info', options)
    },
    [show]
  )

  /**
   * Dismiss a notification
   */
  const dismiss = useCallback((id: string) => {
    // Clear timer if exists
    const timer = timersRef.current.get(id)
    if (timer) {
      clearTimeout(timer)
      timersRef.current.delete(id)
    }

    managerRef.current.remove(id)
  }, [])

  /**
   * Clear all notifications
   */
  const clear = useCallback(() => {
    // Clear all timers
    timersRef.current.forEach((timer) => clearTimeout(timer))
    timersRef.current.clear()

    managerRef.current.clear()
  }, [])

  const value: NotificationContextType = {
    notifications,
    show,
    success,
    error,
    warning,
    info,
    dismiss,
    clear,
  }

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>
}

/**
 * Custom hook to use notifications
 */
export function useNotification(): NotificationContextType {
  const context = useContext(NotificationContext)
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider')
  }
  return context
}
