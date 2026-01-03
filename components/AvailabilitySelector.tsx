'use client'

import { DAYS_OF_WEEK, HOURS_OPTIONS } from '@/lib/constants'
import { cn } from '@/lib/utils'
import { Check } from 'lucide-react'
import { Availability } from '@/types/database'

interface AvailabilitySelectorProps {
  availability: Availability
  onChange: (availability: Availability) => void
}

export function AvailabilitySelector({ availability, onChange }: AvailabilitySelectorProps) {
  const toggleDay = (day: string) => {
    const newDays = availability.days.includes(day)
      ? availability.days.filter(d => d !== day)
      : [...availability.days, day]
    onChange({ ...availability, days: newDays })
  }

  const setHours = (hours: string) => {
    onChange({ ...availability, hours })
  }

  return (
    <div className="space-y-6">
      {/* Days Selection */}
      <div>
        <p className="text-sm font-medium text-gray-700 mb-3">Available Days</p>
        <div className="flex flex-wrap gap-2">
          {DAYS_OF_WEEK.map((day) => {
            const isSelected = availability.days.includes(day)
            return (
              <button
                key={day}
                type="button"
                onClick={() => toggleDay(day)}
                className={cn(
                  'px-4 py-2 rounded-lg border text-sm font-medium transition-all duration-200',
                  isSelected
                    ? 'bg-primary-50 border-primary-500 text-primary-700'
                    : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                )}
              >
                {day.slice(0, 3)}
              </button>
            )
          })}
        </div>
      </div>

      {/* Hours Selection */}
      <div>
        <p className="text-sm font-medium text-gray-700 mb-3">Preferred Hours</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {HOURS_OPTIONS.map((hours) => {
            const isSelected = availability.hours === hours
            return (
              <button
                key={hours}
                type="button"
                onClick={() => setHours(hours)}
                className={cn(
                  'flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-all duration-200',
                  isSelected
                    ? 'bg-primary-50 border-primary-500 text-primary-700'
                    : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                )}
              >
                <span className={cn(
                  'w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors',
                  isSelected
                    ? 'border-primary-500'
                    : 'border-gray-300'
                )}>
                  {isSelected && <span className="w-2 h-2 rounded-full bg-primary-500" />}
                </span>
                {hours}
              </button>
            )
          })}
        </div>
      </div>

      {/* Summary */}
      {availability.days.length > 0 && availability.hours && (
        <div className="p-4 bg-primary-50 rounded-xl border border-primary-100">
          <p className="text-sm text-primary-700">
            <span className="font-medium">Your availability:</span>{' '}
            {availability.days.join(', ')} • {availability.hours}
          </p>
        </div>
      )}
    </div>
  )
}

