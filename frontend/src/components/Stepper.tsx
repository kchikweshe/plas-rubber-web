'use client'
import React from 'react'

export interface Step {
  id: string
  label: string
  description?: string
  icon?: React.ReactNode
}

interface StepperProps {
  steps: Step[]
  currentStep: number
  onStepClick?: (stepIndex: number) => void
  allowStepClick?: boolean
  completedSteps?: number[]
}

/**
 * Horizontal Stepper Component
 * Clean, modern stepper for multi-step forms
 */
export default function Stepper({
  steps,
  currentStep,
  onStepClick,
  allowStepClick = false,
  completedSteps = [],
}: StepperProps) {
  const handleStepClick = (index: number) => {
    if (allowStepClick && onStepClick) {
      onStepClick(index)
    }
  }

  return (
    <div className="w-full py-6">
      <div className="flex items-center justify-between relative">
        {/* Progress Line Background */}
        <div className="absolute top-8 left-0 right-0 h-0.5 bg-gray-200 dark:bg-plas-gray-700 -z-10">
          <div
            className="h-full bg-plas-green-500 transition-all duration-500 ease-out"
            style={{
              width: `${(currentStep / (steps.length - 1)) * 100}%`,
            }}
          />
        </div>

        {steps.map((step, index) => {
          const isActive = index === currentStep
          const isCompleted = completedSteps.includes(index) || index < currentStep
          const isClickable = allowStepClick && (isCompleted || index <= currentStep)

          return (
            <div
              key={step.id}
              className="flex flex-col items-center flex-1 relative"
              style={{ zIndex: 1 }}
            >
              {/* Step Circle */}
              <button
                onClick={() => handleStepClick(index)}
                disabled={!isClickable}
                className={`
                  w-16 h-16 rounded-full flex items-center justify-center
                  font-semibold text-sm transition-all duration-300
                  ${
                    isActive
                      ? 'bg-plas-green-500 text-white shadow-lg shadow-plas-green-500/50 scale-110'
                      : isCompleted
                      ? 'bg-plas-green-500 text-white hover:scale-105'
                      : 'bg-white dark:bg-plas-gray-800 text-gray-400 dark:text-plas-gray-500 border-2 border-gray-200 dark:border-plas-gray-700'
                  }
                  ${isClickable ? 'cursor-pointer hover:shadow-md' : 'cursor-default'}
                `}
              >
                {isCompleted && index !== currentStep ? (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                ) : step.icon ? (
                  step.icon
                ) : (
                  <span className="text-lg">{index + 1}</span>
                )}
              </button>

              {/* Step Label */}
              <div className="mt-3 text-center max-w-[120px]">
                <div
                  className={`
                    text-sm font-semibold transition-colors
                    ${
                      isActive
                        ? 'text-plas-green-600 dark:text-plas-green-400'
                        : isCompleted
                        ? 'text-gray-700 dark:text-plas-gray-300'
                        : 'text-gray-400 dark:text-plas-gray-500'
                    }
                  `}
                >
                  {step.label}
                </div>
                {step.description && (
                  <div
                    className={`
                      text-xs mt-1 transition-colors
                      ${
                        isActive
                          ? 'text-gray-600 dark:text-plas-gray-400'
                          : 'text-gray-400 dark:text-plas-gray-500'
                      }
                    `}
                  >
                    {step.description}
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
