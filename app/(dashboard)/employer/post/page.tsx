'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { Select } from '@/components/ui/Select'
import { SkillSelector } from '@/components/SkillSelector'
import { NEIGHBORHOODS, PAY_TYPES, DEMO_CITY } from '@/lib/constants'
import { Job } from '@/types/database'
import { ArrowLeft, MapPin, DollarSign, Briefcase, CheckCircle, Sparkles, Zap, Rocket, Globe, ShieldCheck, RefreshCw } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === 'true'

export default function PostJobPage() {
  const router = useRouter()
  const { user } = useAuth()

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [neighborhood, setNeighborhood] = useState('')
  const [address, setAddress] = useState('')
  const [skills, setSkills] = useState<string[]>([])
  const [pay, setPay] = useState('')
  const [payType, setPayType] = useState('hourly')
  const [posting, setPosting] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!title || !description || !neighborhood || !pay || skills.length === 0) {
      setError('Please fill in all required fields')
      return
    }

    if (!user) {
      setError('You must be logged in to post a job')
      return
    }

    setPosting(true)
    setError('')

    try {
      if (isDemoMode) {
        await new Promise(resolve => setTimeout(resolve, 1200))

        const newJob: Job = {
          id: `job-${Date.now()}`,
          title,
          description,
          city: DEMO_CITY,
          neighborhood,
          address: address || null,
          latitude: 37.7749 + (Math.random() - 0.5) * 0.05,
          longitude: -122.4194 + (Math.random() - 0.5) * 0.05,
          skills_required: skills,
          pay: parseFloat(pay),
          pay_type: payType as 'hourly' | 'daily' | 'fixed',
          employer_id: user.id,
          status: 'open',
          created_at: new Date().toISOString(),
        }

        try {
          const savedJobs = localStorage.getItem('cityworks_employer_jobs')
          const existingJobs = savedJobs ? JSON.parse(savedJobs) : []
          localStorage.setItem('cityworks_employer_jobs', JSON.stringify([newJob, ...existingJobs]))
        } catch (e) {}
      } else {
        const supabase = createClient()
        const { error } = await supabase
          .from('jobs')
          .insert({
            title,
            description,
            city: DEMO_CITY,
            neighborhood,
            address: address || null,
            latitude: 37.7749 + (Math.random() - 0.5) * 0.05,
            longitude: -122.4194 + (Math.random() - 0.5) * 0.05,
            skills_required: skills,
            pay: parseFloat(pay),
            pay_type: payType as 'hourly' | 'daily' | 'fixed',
            employer_id: user.id,
            status: 'open',
          })
        if (error) {
          setError(error.message || 'Failed to post job. Please try again.')
          setPosting(false)
          return
        }
      }
      router.push('/employer')
    } catch (e) {
      setError('An unexpected error occurred. Please try again.')
      setPosting(false)
    }
  }

  const isValid = title && description && neighborhood && pay && skills.length > 0

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-24 animate-fade-in">
      {/* Cinematic Header Section */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-[#0f172a] p-8 md:p-16 text-white shadow-2xl border border-white/5">
        <div className="absolute top-[-20%] right-[-10%] w-96 h-96 bg-accent-500/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-[-20%] left-[-10%] w-72 h-72 bg-primary-500/10 rounded-full blur-[100px] animate-pulse delay-700" />
        
        <div className="relative z-10">
          <Link 
            href="/employer" 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-bold mb-8 hover:bg-white/10 transition-all text-gray-300 uppercase tracking-widest"
          >
            <ArrowLeft className="w-4 h-4" />
            Employer Hub
          </Link>
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12">
            <div className="max-w-xl animate-scale-in">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold mb-6 backdrop-blur-xl text-accent-400 uppercase tracking-[0.2em]">
                <Rocket className="w-4 h-4" />
                <span>Publishing Engine</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-black leading-tight" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                Launch your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-primary-400">Next Opportunity.</span>
              </h1>
            </div>

            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[2rem] lg:w-72 shrink-0">
               <div className="flex items-center gap-3 mb-4 text-accent-400">
                  <ShieldCheck className="w-5 h-5" />
                  <span className="text-xs font-black uppercase tracking-widest">Verified Posting</span>
               </div>
               <p className="text-[11px] text-gray-400 leading-relaxed font-medium">
                 Your job will be instantly visible to over <span className="text-white font-bold">500+ local youth</span> in your area.
               </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-12 items-start">
        <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-10">
          {error && (
            <div className="p-6 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-sm font-bold animate-shake">
              {error}
            </div>
          )}

          {/* Section 1: Identity */}
          <div className="group relative animate-scale-in">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-accent-500/20 to-primary-500/20 rounded-[2rem] opacity-0 group-hover:opacity-100 blur transition duration-500" />
            <div className="relative card p-8 bg-white border-gray-100 rounded-[2.5rem] hover:border-accent-100 transition-all duration-300">
              <div className="flex items-center gap-4 pb-6 border-b border-gray-50 mb-8">
                <div className="w-14 h-14 bg-accent-50 rounded-2xl flex items-center justify-center">
                  <Briefcase className="w-7 h-7 text-accent-600" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-gray-900 tracking-tight">Job Identity</h2>
                  <p className="text-sm text-gray-500 font-medium">Define the role</p>
                </div>
              </div>

              <div className="space-y-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-black ml-1">Official Job Title</label>
                  <Input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Weekend Barista Specialist"
                    className="h-14 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white text-lg font-bold"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-black ml-1">Mission & Responsibilities</label>
                  <Textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Tell them why they'll love this job..."
                    rows={5}
                    className="rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white p-4 font-medium"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Requirements */}
          <div className="group relative animate-scale-in" style={{ animationDelay: '0.1s' }}>
            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary-500/20 to-accent-500/20 rounded-[2rem] opacity-0 group-hover:opacity-100 blur transition duration-500" />
            <div className="relative card p-8 bg-white border-gray-100 rounded-[2.5rem] hover:border-primary-100 transition-all duration-300">
              <div className="flex items-center gap-4 pb-6 border-b border-gray-50 mb-8">
                <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center">
                  <Sparkles className="w-7 h-7 text-primary-600" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-gray-900 tracking-tight">Talent Profile</h2>
                  <p className="text-sm text-gray-500 font-medium">What skills do they need?</p>
                </div>
              </div>

              <SkillSelector
                selectedSkills={skills}
                onChange={setSkills}
                maxSelections={5}
              />
            </div>
          </div>

          {/* Section 3: Logistics */}
          <div className="group relative animate-scale-in" style={{ animationDelay: '0.2s' }}>
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/20 to-primary-500/20 rounded-[2rem] opacity-0 group-hover:opacity-100 blur transition duration-500" />
            <div className="relative card p-8 bg-white border-gray-100 rounded-[2.5rem] hover:border-blue-100 transition-all duration-300">
              <div className="flex items-center gap-4 pb-6 border-b border-gray-50 mb-8">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center">
                  <MapPin className="w-7 h-7 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-gray-900 tracking-tight">Location & Logistics</h2>
                  <p className="text-sm text-gray-500 font-medium">Where will they be working?</p>
                </div>
              </div>

              <div className="space-y-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-black ml-1">Target Neighborhood</label>
                    <Select
                      id="neighborhood"
                      value={neighborhood}
                      onChange={(e) => setNeighborhood(e.target.value)}
                      options={NEIGHBORHOODS.map(n => ({ value: n, label: n }))}
                      placeholder="Select area"
                      className="h-14 rounded-xl border-gray-100 bg-gray-50 font-bold"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-black ml-1">City</label>
                    <Input id="city" value={DEMO_CITY} disabled className="h-14 rounded-xl bg-gray-100 text-gray-400 border-none font-bold" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-black ml-1">Specific Address (Optional)</label>
                  <Input
                    id="address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="e.g. 4th Floor, Unity Building"
                    className="h-14 rounded-xl border-gray-100 bg-gray-50/50 font-medium"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 4: Budget */}
          <div className="group relative animate-scale-in" style={{ animationDelay: '0.3s' }}>
            <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500/20 to-primary-500/20 rounded-[2rem] opacity-0 group-hover:opacity-100 blur transition duration-500" />
            <div className="relative card p-8 bg-white border-gray-100 rounded-[2.5rem] hover:border-emerald-100 transition-all duration-300">
              <div className="flex items-center gap-4 pb-6 border-b border-gray-50 mb-8">
                <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center">
                  <DollarSign className="w-7 h-7 text-emerald-600" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-gray-900 tracking-tight">Compensation</h2>
                  <p className="text-sm text-gray-500 font-medium">How much will you pay?</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 items-end">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-black ml-1">Amount</label>
                  <div className="relative">
                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                    <Input
                      id="pay"
                      type="number"
                      value={pay}
                      onChange={(e) => setPay(e.target.value)}
                      placeholder="500"
                      className="h-14 pl-12 rounded-xl border-gray-100 bg-gray-50/50 font-black text-xl"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-black ml-1">Payment Type</label>
                  <Select
                    id="payType"
                    value={payType}
                    onChange={(e) => setPayType(e.target.value)}
                    options={PAY_TYPES.map(p => ({ value: p.value, label: p.label }))}
                    className="h-14 rounded-xl border-gray-100 bg-gray-50 font-bold"
                  />
                </div>
              </div>
            </div>
          </div>
        </form>

        {/* Sidebar Status & Actions */}
        <div className="space-y-8 sticky top-24">
          <div className="card p-8 bg-[#0f172a] rounded-[2.5rem] text-white shadow-2xl border border-white/5">
            <div className="flex items-center gap-3 mb-8">
              <Zap className="w-6 h-6 text-accent-400" />
              <h3 className="text-lg font-black uppercase tracking-tight">Live Status</h3>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Visibility</span>
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-2">
                  <Globe className="w-3 h-3" />
                  Instant
                </span>
              </div>

              <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                <p className="text-[11px] text-gray-400 leading-relaxed">
                  Completing all <span className="text-white font-bold">mission-critical</span> fields increases applicant quality by <span className="text-accent-400 font-black">2.5x</span>.
                </p>
              </div>

              <button 
                onClick={handleSubmit}
                disabled={!isValid || posting}
                className={cn(
                  "w-full py-5 rounded-[1.5rem] font-black uppercase tracking-[0.2em] text-xs transition-all flex items-center justify-center gap-3 shadow-xl",
                  isValid && !posting
                    ? "bg-gradient-to-r from-accent-500 to-primary-500 text-white shadow-accent-500/20 hover:scale-[1.02] active:scale-95" 
                    : "bg-white/10 text-gray-500 cursor-not-allowed"
                )}
              >
                {posting ? (
                  <RefreshCw className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    Launch Posting
                    <Rocket className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="card p-8 bg-gray-50 border-transparent rounded-[2.5rem]">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle className="w-5 h-5 text-emerald-500" />
              <h3 className="font-black text-gray-900 uppercase tracking-tight text-sm">Best Practices</h3>
            </div>
            <ul className="space-y-3">
              {['Specific titles win', 'Be clear on pay', 'Mention neighborhood'].map((tip, i) => (
                <li key={i} className="text-xs font-bold text-gray-500 flex items-center gap-2">
                  <div className="w-1 h-1 bg-gray-300 rounded-full" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
