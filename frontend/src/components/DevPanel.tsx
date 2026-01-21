'use client'

import { useState, useEffect } from 'react'

interface DevPanelProps {
  state?: Record<string, any>
  label?: string
}

export default function DevPanel({ state = {}, label = 'Page State' }: DevPanelProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [position, setPosition] = useState({ x: 20, y: 20 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [expandedKeys, setExpandedKeys] = useState<Set<string>>(new Set())

  // Only show in development
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      // Check localStorage for saved state
      const savedOpen = localStorage.getItem('devPanel_open')
      const savedMinimized = localStorage.getItem('devPanel_minimized')
      const savedPosition = localStorage.getItem('devPanel_position')

      if (savedOpen !== null) setIsOpen(savedOpen === 'true')
      if (savedMinimized !== null) setIsMinimized(savedMinimized === 'true')
      if (savedPosition) setPosition(JSON.parse(savedPosition))
    }
  }, [])

  // Save state to localStorage
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      localStorage.setItem('devPanel_open', String(isOpen))
      localStorage.setItem('devPanel_minimized', String(isMinimized))
      localStorage.setItem('devPanel_position', JSON.stringify(position))
    }
  }, [isOpen, isMinimized, position])

  // Handle dragging
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        setPosition({
          x: e.clientX - dragOffset.x,
          y: e.clientY - dragOffset.y,
        })
      }
    }

    const handleMouseUp = () => {
      setIsDragging(false)
    }

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isDragging, dragOffset])

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setDragOffset({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    })
  }

  const toggleExpanded = (key: string) => {
    setExpandedKeys((prev) => {
      const next = new Set(prev)
      if (next.has(key)) {
        next.delete(key)
      } else {
        next.add(key)
      }
      return next
    })
  }

  const renderValue = (value: any, path: string = ''): JSX.Element => {
    if (value === null) {
      return <span className="text-gray-400">null</span>
    }
    if (value === undefined) {
      return <span className="text-gray-400">undefined</span>
    }
    if (typeof value === 'boolean') {
      return <span className="text-purple-600 font-semibold">{String(value)}</span>
    }
    if (typeof value === 'number') {
      return <span className="text-blue-600 font-semibold">{value}</span>
    }
    if (typeof value === 'string') {
      return <span className="text-green-600">"{value}"</span>
    }
    if (typeof value === 'function') {
      return <span className="text-orange-600 italic">function</span>
    }
    if (Array.isArray(value)) {
      const isExpanded = expandedKeys.has(path)
      return (
        <div className="inline">
          <button
            onClick={() => toggleExpanded(path)}
            className="text-gray-600 hover:text-gray-900 font-mono"
          >
            {isExpanded ? '▼' : '▶'} Array[{value.length}]
          </button>
          {isExpanded && (
            <div className="ml-4 mt-1 border-l-2 border-gray-300 pl-3">
              {value.map((item, index) => (
                <div key={index} className="my-1">
                  <span className="text-gray-500 font-mono">[{index}]:</span>{' '}
                  {renderValue(item, `${path}.${index}`)}
                </div>
              ))}
            </div>
          )}
        </div>
      )
    }
    if (typeof value === 'object') {
      const isExpanded = expandedKeys.has(path)
      const keys = Object.keys(value)
      return (
        <div className="inline">
          <button
            onClick={() => toggleExpanded(path)}
            className="text-gray-600 hover:text-gray-900 font-mono"
          >
            {isExpanded ? '▼' : '▶'} Object{'{'}
            {keys.length}
            {'}'}
          </button>
          {isExpanded && (
            <div className="ml-4 mt-1 border-l-2 border-gray-300 pl-3">
              {keys.map((key) => (
                <div key={key} className="my-1">
                  <span className="text-indigo-600 font-mono">{key}:</span>{' '}
                  {renderValue(value[key], `${path}.${key}`)}
                </div>
              ))}
            </div>
          )}
        </div>
      )
    }
    return <span className="text-gray-600">{String(value)}</span>
  }

  // Don't render in production
  if (process.env.NODE_ENV !== 'development') {
    return null
  }

  // Toggle button (always visible in dev)
  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 z-[9999] bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg shadow-lg hover:shadow-xl transition-all hover:scale-105 font-mono text-sm"
        title="Open DevPanel"
      >
        {'<>'} DevPanel
      </button>
    )
  }

  return (
    <div
      className="fixed z-[9999] bg-white dark:bg-gray-900 border-2 border-purple-500 rounded-lg shadow-2xl overflow-hidden"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: isMinimized ? '200px' : '400px',
        maxHeight: isMinimized ? '50px' : '600px',
      }}
    >
      {/* Header */}
      <div
        className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 flex items-center justify-between cursor-move select-none"
        onMouseDown={handleMouseDown}
      >
        <div className="flex items-center gap-2">
          <span className="font-mono text-sm font-bold">{'<>'}</span>
          <span className="font-semibold text-sm">{label}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="hover:bg-white/20 rounded px-2 py-1 transition"
            title={isMinimized ? 'Maximize' : 'Minimize'}
          >
            {isMinimized ? '□' : '_'}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="hover:bg-white/20 rounded px-2 py-1 transition"
            title="Close"
          >
            ×
          </button>
        </div>
      </div>

      {/* Content */}
      {!isMinimized && (
        <div className="p-4 overflow-y-auto max-h-[550px] bg-gray-50 dark:bg-gray-800">
          <div className="space-y-2">
            {Object.keys(state).length === 0 ? (
              <div className="text-gray-400 text-sm italic text-center py-8">
                No state data to display
              </div>
            ) : (
              Object.entries(state).map(([key, value]) => (
                <div key={key} className="bg-white dark:bg-gray-700 rounded p-3 border border-gray-200 dark:border-gray-600">
                  <div className="font-mono text-sm">
                    <span className="text-indigo-600 dark:text-indigo-400 font-bold">{key}:</span>{' '}
                    {renderValue(value, key)}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Metadata */}
          <div className="mt-4 pt-4 border-t border-gray-300 dark:border-gray-600">
            <div className="text-xs text-gray-500 dark:text-gray-400 space-y-1">
              <div>
                <strong>Keys:</strong> {Object.keys(state).length}
              </div>
              <div>
                <strong>Updated:</strong> {new Date().toLocaleTimeString()}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
