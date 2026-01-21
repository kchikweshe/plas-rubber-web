'use client'

import { useEffect, useState, useId } from 'react'
import { useDevPanelContext } from '@/contexts/DevPanelContext'

/**
 * Hook to track state values for the DevPanel
 * Usage:
 * const devState = useDevPanel('MyPage', {
 *   user,
 *   products,
 *   isLoading,
 *   error
 * })
 */
export function useDevPanel<T extends Record<string, any>>(
  key: string,
  state: T,
  options?: { autoRegister?: boolean }
): T {
  const { registerState, unregisterState } = useDevPanelContext()
  const [trackedState, setTrackedState] = useState<T>(state)
  const autoRegister = options?.autoRegister !== false

  useEffect(() => {
    setTrackedState(state)
  }, [state])

  // Auto-register with global DevPanel context if enabled
  useEffect(() => {
    if (autoRegister && process.env.NODE_ENV === 'development') {
      registerState(key, state)
      return () => unregisterState(key)
    }
  }, [autoRegister, key, state, registerState, unregisterState])

  // Log changes in development
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      const changed = Object.keys(state).filter(
        (key) => JSON.stringify(state[key]) !== JSON.stringify(trackedState[key])
      )
      if (changed.length > 0) {
        console.log(`🔄 [${key}] State changed:`, changed)
      }
    }
  }, [key, state, trackedState])

  return trackedState
}

/**
 * Hook to merge multiple state objects for DevPanel
 * Usage:
 * const devState = useMergedDevState(
 *   { label: 'User', state: { user, isLoggedIn } },
 *   { label: 'Products', state: { products, loading } }
 * )
 */
export function useMergedDevState(
  ...states: Array<{ label: string; state: Record<string, any> }>
): Record<string, any> {
  return states.reduce((acc, { label, state }) => {
    Object.entries(state).forEach(([key, value]) => {
      acc[`${label}.${key}`] = value
    })
    return acc
  }, {} as Record<string, any>)
}
