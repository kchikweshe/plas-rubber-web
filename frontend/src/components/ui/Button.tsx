import React from 'react'
export default function Button({ children, className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`px-4 py-2 rounded-md font-semibold bg-primary text-white hover:bg-hover transition-colors duration-200 ${className || ''}`}
    >
      {children}
    </button>
  )
}
