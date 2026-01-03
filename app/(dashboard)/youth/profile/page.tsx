'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { SkillSelector } from '@/components/SkillSelector'
import { AvailabilitySelector } from '@/components/AvailabilitySelector'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { NEIGHBORHOODS, DEMO_CITY } from '@/lib/constants'
import { Availability } from '@/types/database'
import { User, MapPin, CheckCircle, ArrowLeft, Sparkles, ShieldCheck, Zap, Save, RefreshCw } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export default function YouthProfilePage() {
  const router = useRouter()
  const { user, updateProfile } = useAuth()
  
  const [name, setName] = useState('')
  const [city, setCity] = useState(DEMO_CITY)
  const [neighborhood, setNeighborhood] = useState('')
  const [skills, setSkills] = useState<string[]>([])
  const [availability, setAvailability] = useState<Availability>({
    days: [],
    hours: '',
  })
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (user) {
      setName(user.name || '')
      setCity(user.city || DEMO_CITY)
      setNeighborhood(user.neighborhood || '')
      setSkills(user.skills || [])
      setAvailability(user.availability || { days: [], hours: '' })
    }
  }, [user])

  const handleSave = async () => {
    setSaving(true)
    
    await updateProfile({
      name,
      city,
      neighborhood,
      skills,
      availability,
    })

    setSaving(false)
    setSaved(true)
    
    setTimeout(() => {
      setSaved(false)
    }, 3000)
  }

  // Calculate completion percentage
  const fields = [
    name, 
    city, 
    neighborhood, 
    skills.length > 0, 
    availability.days.length > 0, 
    availability.hours
  ]
  const completedFields = fields.filter(Boolean).length
  const completionPercentage = Math.round((completedFields / fields.length) * 100)
  const isComplete = completionPercentage === 100

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-24 animate-fade-in">
      {/* Dynamic Header Section */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-[#0f172a] p-8 md:p-12 text-white shadow-2xl border border-white/5">
        <div className="absolute top-[-20%] right-[-10%] w-96 h-96 bg-blue-500/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-[-20%] left-[-10%] w-72 h-72 bg-emerald-500/10 rounded-full blur-[100px] animate-pulse delay-700" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="animate-scale-in">
            <Link 
              href="/youth" 
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-bold mb-6 hover:bg-white/10 transition-all text-gray-300 uppercase tracking-widest"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Feed
            </Link>
            <h1 className="text-4xl md:text-5xl font-black leading-tight" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              Setup your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400 text-glow">Professional Identity</span>
            </h1>
          </div>

          <div className="md:w-72 shrink-0">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-[2rem]">
              <div className="flex items-center justify-between mb-4">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Profile Power</p>
                <span className="text-xl font-black text-white">{completionPercentage}%</span>
              </div>
              <div className="h-2.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div 
                  className={cn(
                    "h-full transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(59,130,246,0.5)]",
                    isComplete ? "bg-gradient-to-r from-emerald-400 to-emerald-500" : "bg-gradient-to-r from-primary-500 to-accent-500"
                  )}
                  style={{ width: `${completionPercentage}%` }}
                />
              </div>
              <p className="text-[10px] text-gray-400 mt-4 text-center font-medium">
                {isComplete ? 'Elite Profile Active' : 'Finish all sections to unlock premium roles'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        {/* Main Form Sections */}
        <div className="lg:col-span-2 space-y-8">
          {/* Basic Info */}
          <div className="group relative animate-scale-in">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary-500/20 to-accent-500/20 rounded-[2rem] opacity-0 group-hover:opacity-100 blur transition duration-500" />
            <div className="relative card p-8 bg-white border-gray-100 rounded-[2rem] hover:border-primary-100 transition-all duration-300">
              <div className="flex items-center gap-4 pb-6 border-b border-gray-50 mb-8">
                <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center">
                  <User className="w-7 h-7 text-primary-600" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-gray-900 tracking-tight">Personal Details</h2>
                  <p className="text-sm text-gray-500 font-medium">How should we address you?</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-2 group/input">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold ml-1 transition-colors group-focus-within/input:text-primary-500">Full Legal Name</label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alex Johnson"
                    className="h-14 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all text-lg font-medium"
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold ml-1">City</label>
                    <Input
                      id="city"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Addis Ababa"
                      className="h-14 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all font-medium"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold ml-1">Neighborhood</label>
                    <Select
                      id="neighborhood"
                      value={neighborhood}
                      onChange={(e) => setNeighborhood(e.target.value)}
                      options={NEIGHBORHOODS.map(n => ({ value: n, label: n }))}
                      placeholder="Select area"
                      className="h-14 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white transition-all font-medium"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="group relative animate-scale-in" style={{ animationDelay: '0.1s' }}>
            <div className="absolute -inset-0.5 bg-gradient-to-r from-accent-500/20 to-primary-500/20 rounded-[2rem] opacity-0 group-hover:opacity-100 blur transition duration-500" />
            <div className="relative card p-8 bg-white border-gray-100 rounded-[2rem] hover:border-accent-100 transition-all duration-300">
              <div className="flex items-center gap-4 pb-6 border-b border-gray-50 mb-8">
                <div className="w-14 h-14 bg-accent-50 rounded-2xl flex items-center justify-center">
                  <Sparkles className="w-7 h-7 text-accent-600" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-gray-900 tracking-tight">Your Skillset</h2>
                  <p className="text-sm text-gray-500 font-medium">What are your superpowers?</p>
                </div>
              </div>

              <SkillSelector
                selectedSkills={skills}
                onChange={setSkills}
              />
            </div>
          </div>

          {/* Availability */}
          <div className="group relative animate-scale-in" style={{ animationDelay: '0.2s' }}>
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/20 to-primary-500/20 rounded-[2rem] opacity-0 group-hover:opacity-100 blur transition duration-500" />
            <div className="relative card p-8 bg-white border-gray-100 rounded-[2rem] hover:border-blue-100 transition-all duration-300">
              <div className="flex items-center gap-4 pb-6 border-b border-gray-50 mb-8">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center">
                  <MapPin className="w-7 h-7 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-gray-900 tracking-tight">Availability</h2>
                  <p className="text-sm text-gray-500 font-medium">When can you start working?</p>
                </div>
              </div>

              <AvailabilitySelector
                availability={availability}
                onChange={setAvailability}
              />
            </div>
          </div>
        </div>

        {/* Sidebar Actions */}
        <div className="space-y-8 sticky top-24">
          <div className="card p-8 bg-[#0f172a] rounded-[2rem] text-white shadow-xl shadow-black/10">
            <div className="flex items-center gap-3 mb-6">
              <ShieldCheck className="w-6 h-6 text-primary-400" />
              <h3 className="text-lg font-bold">Profile Actions</h3>
            </div>
            
            <div className="space-y-4">
              <button 
                onClick={handleSave}
                disabled={saving}
                className={cn(
                  "w-full py-4 rounded-2xl font-black uppercase tracking-widest text-sm transition-all flex items-center justify-center gap-3 shadow-lg",
                  saved 
                    ? "bg-emerald-500 text-white shadow-emerald-500/20" 
                    : "bg-primary-600 text-white hover:bg-primary-500 shadow-primary-500/20 active:scale-95"
                )}
              >
                {saving ? (
                  <RefreshCw className="w-5 h-5 animate-spin" />
                ) : saved ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Saved!
                  </>
                ) : (
                  <>
                    <Save className="w-5 h-5" />
                    Save Changes
                  </>
                )}
              </button>

              <button 
                onClick={() => router.push('/youth')}
                className="w-full py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] text-gray-400 hover:text-white transition-colors border border-white/5 hover:border-white/10"
              >
                Exit without saving
              </button>
            </div>

            <div className="mt-8 p-6 bg-white/5 rounded-2xl border border-white/5">
              <p className="text-xs text-gray-400 leading-relaxed">
                Your profile is your CV on CityWorks. Keeping it updated increases your chances of getting hired by <span className="text-white font-bold">3x</span>.
              </p>
            </div>
          </div>

          {/* Quick Tips */}
          <div className="card p-8 bg-gray-50 border-transparent rounded-[2rem]">
            <div className="flex items-center gap-3 mb-4">
              <Zap className="w-5 h-5 text-yellow-500 fill-current" />
              <h3 className="font-bold text-gray-900">Pro Tip</h3>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed font-medium">
              Adding specialized skills like "Technical Support" or "Social Media" can unlock higher-paying roles in your area.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
