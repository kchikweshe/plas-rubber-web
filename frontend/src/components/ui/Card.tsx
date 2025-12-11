import React from 'react'
export default function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-lg overflow-hidden shadow-md bg-cardBg p-0 ${className}`}>
      {children}
    </div>
  )
}
