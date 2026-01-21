'use client'

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react'

interface DevPanelContextType {
  registerState: (key: string, state: any) => void
  unregisterState: (key: string) => void
  getAllStates: () => Record<string, any>
}

const DevPanelContext = createContext<DevPanelContextType | undefined>(undefined)

export function DevPanelProvider({ children }: { children: ReactNode }) {
  const [states, setStates] = useState<Record<string, any>>({})

  const registerState = useCallback((key: string, state: any) => {
    setStates((prev) => ({
      ...prev,
      [key]: state,
    }))
  }, [])

  const unregisterState = useCallback((key: string) => {
    setStates((prev) => {
      const newStates = { ...prev }
      delete newStates[key]
      return newStates
    })
  }, [])

  const getAllStates = useCallback(() => {
    return states
  }, [states])

  return (
    <DevPanelContext.Provider value={{ registerState, unregisterState, getAllStates }}>
      {children}
    </DevPanelContext.Provider>
  )
}

export function useDevPanelContext() {
  const context = useContext(DevPanelContext)
  if (context === undefined) {
    // Return a no-op context if not within provider (production or disabled)
    return {
      registerState: () => {},
      unregisterState: () => {},
      getAllStates: () => ({}),
    }
  }
  return context
}
