'use client'

import { SKILLS } from '@/lib/constants'
import { cn } from '@/lib/utils'
import { Check } from 'lucide-react'

interface SkillSelectorProps {
  selectedSkills: string[]
  onChange: (skills: string[]) => void
  maxSelections?: number
}

export function SkillSelector({ selectedSkills, onChange, maxSelections }: SkillSelectorProps) {
  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      onChange(selectedSkills.filter(s => s !== skill))
    } else {
      if (maxSelections && selectedSkills.length >= maxSelections) {
        return
      }
      onChange([...selectedSkills, skill])
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">
          {selectedSkills.length} selected
          {maxSelections && ` (max ${maxSelections})`}
        </span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
        {SKILLS.map((skill) => {
          const isSelected = selectedSkills.includes(skill)
          const isDisabled = maxSelections && selectedSkills.length >= maxSelections && !isSelected
          
          return (
            <button
              key={skill}
              type="button"
              onClick={() => toggleSkill(skill)}
              disabled={isDisabled}
              className={cn(
                'flex items-center gap-2 px-3 py-2.5 rounded-xl border text-sm font-medium transition-all duration-200',
                isSelected
                  ? 'bg-primary-50 border-primary-500 text-primary-700'
                  : 'bg-white border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50',
                isDisabled && 'opacity-50 cursor-not-allowed'
              )}
            >
              <span className={cn(
                'w-4 h-4 rounded border flex items-center justify-center transition-colors',
                isSelected
                  ? 'bg-primary-500 border-primary-500'
                  : 'border-gray-300'
              )}>
                {isSelected && <Check className="w-3 h-3 text-white" />}
              </span>
              <span className="truncate">{skill}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

