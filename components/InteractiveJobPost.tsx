'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Plus, X, Check } from 'lucide-react'
import { Button } from './ui/Button'
import { Input } from './ui/Input'
import { Select } from './ui/Select'
import { SKILLS, PAY_TYPES } from '@/lib/constants'
import { cn } from '@/lib/utils'

export function InteractiveJobPost() {
  const router = useRouter()
  const [jobTitle, setJobTitle] = useState('Weekend Helper')
  const [selectedSkills, setSelectedSkills] = useState<string[]>(['Customer Service', 'Retail'])
  const [pay, setPay] = useState('180')
  const [payType, setPayType] = useState('hourly')
  const [isAddingSkill, setIsAddingSkill] = useState(false)
  const [isPosted, setIsPosted] = useState(false)

  const handlePostJob = () => {
    setIsPosted(true)
    setTimeout(() => {
      router.push('/signup?role=employer')
    }, 1500)
  }

  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter(s => s !== skill))
    } else {
      setSelectedSkills([...selectedSkills, skill])
    }
  }

  if (isPosted) {
    return (
      <div className="card p-8 bg-green-50 border-green-200 flex flex-col items-center justify-center text-center space-y-4 animate-scale-in">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
          <Check className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-xl font-bold text-green-900">Great Job!</h3>
        <p className="text-green-700">Redirecting you to complete your employer profile...</p>
      </div>
    )
  }

  return (
    <div className="card p-8 bg-gradient-to-br from-accent-50 to-primary-50 relative overflow-hidden">
      <div className="space-y-6 relative z-10">
        <Input
          label="Job Title"
          value={jobTitle}
          onChange={(e) => setJobTitle(e.target.value)}
          placeholder="e.g. Weekend Helper"
          className="bg-white"
        />

        <div className="space-y-2">
          <label className="label">Skills Needed</label>
          <div className="flex flex-wrap gap-2">
            {selectedSkills.map((skill) => (
              <span key={skill} className="skill-badge bg-white border-primary-200 flex items-center gap-1 animate-scale-in">
                {skill}
                <button 
                  onClick={() => toggleSkill(skill)}
                  className="hover:text-red-500 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
            {!isAddingSkill ? (
              <button 
                onClick={() => setIsAddingSkill(true)}
                className="px-3 py-1 border border-dashed border-primary-300 rounded-full text-sm text-primary-600 hover:border-primary-500 hover:bg-primary-50 transition-all flex items-center gap-1"
              >
                <Plus className="w-3 h-3" />
                Add skill
              </button>
            ) : (
              <div className="flex flex-wrap gap-2 animate-slide-up">
                {SKILLS.filter(s => !selectedSkills.includes(s)).slice(0, 5).map(skill => (
                  <button
                    key={skill}
                    onClick={() => {
                      toggleSkill(skill)
                      setIsAddingSkill(false)
                    }}
                    className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-medium hover:bg-primary-200"
                  >
                    {skill}
                  </button>
                ))}
                <button 
                  onClick={() => setIsAddingSkill(false)}
                  className="p-1 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Pay (ETB)"
            type="number"
            value={pay}
            onChange={(e) => setPay(e.target.value)}
            className="bg-white"
          />
          <Select
            label="Per"
            value={payType}
            onChange={(e) => setPayType(e.target.value)}
            options={PAY_TYPES.map(p => ({ value: p.value, label: p.label.replace('Per ', '') }))}
            className="bg-white"
          />
        </div>

        <Button 
          className="w-full bg-primary-600 hover:bg-primary-700 text-white shadow-lg shadow-primary-600/25"
          onClick={handlePostJob}
        >
          Post Job
        </Button>
      </div>
      
      {/* Decorative background element */}
      <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary-200/20 rounded-full blur-2xl" />
    </div>
  )
}

