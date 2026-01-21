'use client'

import { useEffect, useState } from 'react'
import { useDevPanelContext } from '@/contexts/DevPanelContext'
import DevPanel from './DevPanel'

/**
 * GlobalDevPanel - Automatically collects state from all pages using useDevPanel hook
 * Only renders in development mode
 */
export default function GlobalDevPanel() {
  const { getAllStates } = useDevPanelContext()
  const [globalState, setGlobalState] = useState<Record<string, any>>({})

  useEffect(() => {
    // Update global state periodically
    const interval = setInterval(() => {
      const states = getAllStates()
      setGlobalState(states)
    }, 100) // Update every 100ms for smooth updates

    return () => clearInterval(interval)
  }, [getAllStates])

  // Don't render in production
  if (process.env.NODE_ENV !== 'development') {
    return null
  }

  return <DevPanel state={globalState} label="Global State Monitor" />
}
