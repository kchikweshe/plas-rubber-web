/**
 * Notification System Types
 * Following OOP principles and TypeScript best practices
 */

export type NotificationType = 'info' | 'success' | 'warning' | 'error'

export interface NotificationAction {
  label: string
  onClick: () => void
}

export interface NotificationLink {
  label: string
  href: string
}

export interface NotificationConfig {
  id: string
  message: string
  type: NotificationType
  duration?: number // Auto-dismiss duration in ms (0 = no auto-dismiss)
  action?: NotificationAction
  link?: NotificationLink
  dismissible?: boolean
}

/**
 * Notification Class - OOP Model
 * Encapsulates notification data and behavior
 */
export class Notification {
  public readonly id: string
  public readonly message: string
  public readonly type: NotificationType
  public readonly duration: number
  public readonly action?: NotificationAction
  public readonly link?: NotificationLink
  public readonly dismissible: boolean
  public readonly createdAt: Date

  constructor(config: Omit<NotificationConfig, 'id'> & { id?: string }) {
    this.id = config.id || this.generateId()
    this.message = config.message
    this.type = config.type
    this.duration = config.duration ?? 5000 // Default 5 seconds
    this.action = config.action
    this.link = config.link
    this.dismissible = config.dismissible ?? true
    this.createdAt = new Date()
  }

  /**
   * Generate unique notification ID
   */
  private generateId(): string {
    return `notification-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
  }

  /**
   * Check if notification should auto-dismiss
   */
  public shouldAutoDismiss(): boolean {
    return this.duration > 0
  }

  /**
   * Get icon for notification type
   */
  public getIcon(): string {
    switch (this.type) {
      case 'success':
        return 'check-circle'
      case 'error':
        return 'x-circle'
      case 'warning':
        return 'exclamation-triangle'
      case 'info':
      default:
        return 'information-circle'
    }
  }

  /**
   * Get color scheme for notification type
   */
  public getColorScheme(): {
    bg: string
    border: string
    icon: string
    text: string
  } {
    switch (this.type) {
      case 'success':
        return {
          bg: 'bg-green-50 dark:bg-green-900/20 light:bg-green-50',
          border: 'border-green-200 dark:border-green-800 light:border-green-200',
          icon: 'text-green-600 dark:text-green-400 light:text-green-600',
          text: 'text-green-900 dark:text-green-100 light:text-green-900',
        }
      case 'error':
        return {
          bg: 'bg-red-50 dark:bg-red-900/20 light:bg-red-50',
          border: 'border-red-200 dark:border-red-800 light:border-red-200',
          icon: 'text-red-600 dark:text-red-400 light:text-red-600',
          text: 'text-red-900 dark:text-red-100 light:text-red-900',
        }
      case 'warning':
        return {
          bg: 'bg-yellow-50 dark:bg-yellow-900/20 light:bg-yellow-50',
          border: 'border-yellow-200 dark:border-yellow-800 light:border-yellow-200',
          icon: 'text-yellow-600 dark:text-yellow-400 light:text-yellow-600',
          text: 'text-yellow-900 dark:text-yellow-100 light:text-yellow-900',
        }
      case 'info':
      default:
        return {
          bg: 'bg-blue-50 dark:bg-blue-900/20 light:bg-blue-50',
          border: 'border-blue-200 dark:border-blue-800 light:border-blue-200',
          icon: 'text-blue-600 dark:text-blue-400 light:text-blue-600',
          text: 'text-blue-900 dark:text-blue-100 light:text-blue-900',
        }
    }
  }
}

/**
 * Notification Manager Class - OOP Service
 * Manages notification lifecycle and state
 */
export class NotificationManager {
  private notifications: Map<string, Notification>
  private listeners: Set<(notifications: Notification[]) => void>

  constructor() {
    this.notifications = new Map()
    this.listeners = new Set()
  }

  /**
   * Add a new notification
   */
  public add(config: Omit<NotificationConfig, 'id'> & { id?: string }): string {
    const notification = new Notification(config)
    this.notifications.set(notification.id, notification)
    this.notify()
    return notification.id
  }

  /**
   * Remove a notification by ID
   */
  public remove(id: string): void {
    this.notifications.delete(id)
    this.notify()
  }

  /**
   * Clear all notifications
   */
  public clear(): void {
    this.notifications.clear()
    this.notify()
  }

  /**
   * Get all notifications as array
   */
  public getAll(): Notification[] {
    return Array.from(this.notifications.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    )
  }

  /**
   * Subscribe to notification changes
   */
  public subscribe(listener: (notifications: Notification[]) => void): () => void {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  /**
   * Notify all listeners of changes
   */
  private notify(): void {
    const notifications = this.getAll()
    this.listeners.forEach((listener) => listener(notifications))
  }
}
