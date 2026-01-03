'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/lib/auth-context'
import { createClient } from '@/lib/supabase/client'
import { JobCard } from '@/components/JobCard'
import { demoJobs, demoApplications } from '@/lib/demo-data'
import { Job, Application } from '@/types/database'
import { Search, MapPin, Filter, Briefcase, Clock, CheckCircle, ArrowRight, Sparkles, TrendingUp, Target, ShieldCheck, Zap } from 'lucide-react'
import { NEIGHBORHOODS } from '@/lib/constants'
import Link from 'next/link'
import { cn } from '@/lib/utils'

const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === 'true'

export default function YouthDashboard() {
  const { user } = useAuth()
  const [jobs, setJobs] = useState<Job[]>([])
  const [applications, setApplications] = useState<Application[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string>('')
  const [applyingTo, setApplyingTo] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'jobs' | 'applications'>('jobs')

  useEffect(() => {
    const loadData = async () => {
      if (isDemoMode) {
        setJobs(demoJobs.filter(j => j.status === 'open'))
        try {
          const savedApps = localStorage.getItem('cityworks_applications')
          if (savedApps) {
            setApplications(JSON.parse(savedApps))
          } else {
            const userApps = demoApplications.filter(a => a.user_id === user?.id)
            setApplications(userApps)
          }
        } catch (e) {
          const userApps = demoApplications.filter(a => a.user_id === user?.id)
          setApplications(userApps)
        }
      } else {
        const supabase = createClient()
        try {
          const { data: jobsData, error: jobsError } = await supabase
            .from('jobs')
            .select('*')
            .eq('status', 'open')
            .order('created_at', { ascending: false })

          if (jobsError) {
            setJobs(demoJobs.filter(j => j.status === 'open'))
          } else {
            setJobs(jobsData || [])
          }

          if (user) {
            const { data: appsData, error: appsError } = await supabase
              .from('applications')
              .select('*')
              .eq('user_id', user.id)
              .order('applied_at', { ascending: false })

            if (appsError) {
              setApplications([])
            } else {
              setApplications(appsData || [])
            }
          }
        } catch (e) {
          setJobs(demoJobs.filter(j => j.status === 'open'))
          setApplications([])
        }
      }
    }

    loadData()
  }, [user])

  const handleApply = async (jobId: string) => {
    if (!user) return
    setApplyingTo(jobId)

    try {
      if (isDemoMode) {
        await new Promise(resolve => setTimeout(resolve, 800))
        const newApplication: Application = {
          id: `app-${Date.now()}`,
          job_id: jobId,
          user_id: user.id,
          status: 'pending',
          applied_at: new Date().toISOString(),
        }
        const updatedApplications = [...applications, newApplication]
        setApplications(updatedApplications)
        try {
          localStorage.setItem('cityworks_applications', JSON.stringify(updatedApplications))
        } catch (e) {}
      } else {
        const supabase = createClient()
        const { data, error } = await supabase
          .from('applications')
          .insert({ job_id: jobId, user_id: user.id, status: 'pending' })
          .select()
          .single()

        if (error) {
          if (error.code === '23505') alert('You have already applied to this job')
          else alert('Failed to apply. Please try again.')
          setApplyingTo(null)
          return
        }

        if (data) {
          const newApplication: Application = {
            id: data.id,
            job_id: data.job_id,
            user_id: data.user_id,
            status: data.status,
            applied_at: data.applied_at,
          }
          setApplications([...applications, newApplication])
        }
      }
    } catch (e) {
      alert('An unexpected error occurred. Please try again.')
    } finally {
      setApplyingTo(null)
    }
  }

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.skills_required.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesNeighborhood = !selectedNeighborhood || job.neighborhood === selectedNeighborhood
    return matchesSearch && matchesNeighborhood
  })

  const appliedJobIds = applications.map(a => a.job_id)
  const applicationsWithJobs = applications.map(app => ({
    ...app,
    job: jobs.find(j => j.id === app.job_id) || demoJobs.find(j => j.id === app.job_id),
  }))

  const profileComplete = user?.skills && user.skills.length > 0 && user.availability
  const completionPercentage = !profileComplete ? 40 : 100

  return (
    <div className="space-y-12 pb-20 max-w-7xl mx-auto">
      {/* Immersive Hero Section with Glassmorphism */}
      <div className="relative group perspective-1000">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-accent-600 rounded-[3rem] blur-2xl opacity-10 group-hover:opacity-20 transition-opacity duration-700" />
        
        <div className="relative overflow-hidden rounded-[3rem] bg-[#0f172a] shadow-2xl shadow-primary-500/10 border border-white/5">
          {/* Animated Background Gradients */}
          <div className="absolute top-[-50%] right-[-20%] w-[100%] h-[150%] bg-primary-500/10 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-[-50%] left-[-20%] w-[80%] h-[120%] bg-accent-500/10 rounded-full blur-[100px] animate-pulse delay-1000" />
          
          <div className="relative z-10 px-8 py-12 md:p-16">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12">
              <div className="max-w-2xl animate-scale-in">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold mb-8 backdrop-blur-xl text-primary-400 uppercase tracking-[0.2em]">
                  <Zap className="w-4 h-4" />
                  <span>Personal Dashboard</span>
                </div>
                
                <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] text-white" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                  Level up your <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">career journey.</span>
                </h1>
                
                <p className="mt-8 text-xl text-gray-400 leading-relaxed font-medium">
                  Hey {user?.name?.split(' ')[0]}, you've got <span className="text-white font-bold">{filteredJobs.length} active roles</span> waiting for your skills in {user?.city || 'the city'}.
                </p>
              </div>

              {/* Enhanced Profile Completion Card */}
              <div className="lg:w-80 shrink-0">
                <div className="bg-white/5 backdrop-blur-2xl border border-white/10 p-8 rounded-[2.5rem] shadow-inner">
                  <div className="flex items-center justify-between mb-6">
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Progress</p>
                    <span className="text-2xl font-black text-white">{completionPercentage}%</span>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="h-3 w-full bg-white/10 rounded-full overflow-hidden mb-8">
                    <div 
                      className="h-full bg-gradient-to-r from-primary-500 to-accent-500 transition-all duration-1000 ease-out"
                      style={{ width: `${completionPercentage}%` }}
                    />
                  </div>

                  {!profileComplete ? (
                    <div className="space-y-4">
                      <p className="text-sm text-gray-300">Unlock <span className="text-white font-bold">Premium Badges</span> by finishing your profile today.</p>
                      <Link 
                        href="/youth/profile" 
                        className="w-full bg-white text-black py-4 rounded-2xl font-bold hover:scale-[1.02] transition-all flex items-center justify-center gap-2 group shadow-xl shadow-white/5"
                      >
                        Start Now
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center text-center">
                      <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center mb-4">
                        <ShieldCheck className="w-8 h-8 text-emerald-400" />
                      </div>
                      <p className="text-sm font-bold text-emerald-400">Elite Profile Active</p>
                      <p className="text-xs text-gray-500 mt-1">Ready for priority matching</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modern High-Impact Stats Section */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { label: 'Market Jobs', value: jobs.length, icon: Target, color: 'text-blue-400', bg: 'bg-blue-500/10' },
          { label: 'Total Applied', value: applications.length, icon: Zap, color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
          { label: 'Pending Review', value: applications.filter(a => a.status === 'pending').length, icon: Clock, color: 'text-orange-400', bg: 'bg-orange-500/10' },
          { label: 'Accepted', value: applications.filter(a => a.status === 'accepted').length, icon: ShieldCheck, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
        ].map((stat, i) => (
          <div key={i} className="group relative">
            <div className="absolute inset-0 bg-gray-100 rounded-[2rem] translate-y-2 opacity-0 group-hover:opacity-100 transition-all duration-300" />
            <div className="relative card h-full p-8 bg-white border-transparent hover:border-gray-200 transition-all duration-300 hover:-translate-y-1">
              <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-sm", stat.bg)}>
                <stat.icon className={cn("w-7 h-7", stat.color)} />
              </div>
              <p className="text-4xl font-black text-gray-900 tracking-tight">{stat.value}</p>
              <p className="text-xs font-bold text-gray-400 mt-2 uppercase tracking-[0.2em]">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Experience Toggle & Search */}
      <div className="space-y-10 pt-4">
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-10">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              {activeTab === 'jobs' ? 'Opportunities Feed' : 'My Career History'}
            </h2>
            <div className="inline-flex p-1.5 bg-gray-100 rounded-[1.5rem] w-fit shadow-inner border border-gray-200/50">
              <button
                onClick={() => setActiveTab('jobs')}
                className={cn(
                  "px-8 py-3 rounded-[1.2rem] text-sm font-bold transition-all duration-300",
                  activeTab === 'jobs' ? "bg-white text-gray-900 shadow-xl" : "text-gray-500 hover:text-gray-800"
                )}
              >
                Explore Feed
              </button>
              <button
                onClick={() => setActiveTab('applications')}
                className={cn(
                  "px-8 py-3 rounded-[1.2rem] text-sm font-bold transition-all duration-300",
                  activeTab === 'applications' ? "bg-white text-gray-900 shadow-xl" : "text-gray-500 hover:text-gray-800"
                )}
              >
                My History
              </button>
            </div>
          </div>

          {activeTab === 'jobs' && (
            <div className="flex flex-col sm:flex-row gap-4 flex-1 max-w-3xl">
              <div className="relative flex-1 group">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-primary-500 transition-colors" />
                <input
                  type="text"
                  placeholder="Filter by skills, titles, or tags..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border-2 border-transparent bg-gray-50 pl-14 pr-6 py-4 rounded-2xl text-base focus:bg-white focus:border-primary-500 outline-none transition-all shadow-sm font-medium placeholder:text-gray-400"
                />
              </div>
              <div className="relative min-w-[200px]">
                <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  value={selectedNeighborhood}
                  onChange={(e) => setSelectedNeighborhood(e.target.value)}
                  className="w-full bg-gray-50 border-2 border-transparent pl-14 pr-12 py-4 rounded-2xl text-base focus:bg-white focus:border-primary-500 outline-none appearance-none transition-all cursor-pointer shadow-sm font-bold text-gray-700"
                >
                  <option value="">All Regions</option>
                  {NEIGHBORHOODS.map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
                <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                   <Filter className="w-4 h-4" />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Content Feed */}
        <div className="relative">
          {activeTab === 'jobs' ? (
            <div className="space-y-10">
              {/* Quick Suggestion Chips */}
              <div className="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
                <span className="text-xs font-black text-gray-400 uppercase tracking-widest mr-2 whitespace-nowrap">Suggested:</span>
                {['Cleaning', 'Delivery', 'Waitstaff', 'Gardening', 'Tutoring'].map((tag) => (
                  <button 
                    key={tag}
                    onClick={() => setSearchQuery(tag)}
                    className="px-5 py-2 bg-white border border-gray-100 rounded-full text-xs font-bold text-gray-600 hover:border-primary-500 hover:text-primary-600 transition-all whitespace-nowrap shadow-sm active:scale-95"
                  >
                    {tag}
                  </button>
                ))}
              </div>

              {filteredJobs.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                  {filteredJobs.map((job, idx) => (
                    <div key={job.id} className="animate-scale-in" style={{ animationDelay: `${idx * 0.05}s` }}>
                      <JobCard
                        job={job}
                        onApply={handleApply}
                        isApplied={appliedJobIds.includes(job.id)}
                        isApplying={applyingTo === job.id}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-32 bg-gray-50/50 rounded-[4rem] border-4 border-dashed border-gray-100">
                  <div className="w-24 h-24 bg-white rounded-[2.5rem] flex items-center justify-center mb-8 shadow-2xl">
                    <Search className="w-10 h-10 text-gray-200" />
                  </div>
                  <h3 className="text-3xl font-black text-gray-900 tracking-tight">No results found</h3>
                  <p className="text-gray-400 mt-3 text-lg font-medium">Try different keywords or regions.</p>
                  <button 
                    onClick={() => {setSearchQuery(''); setSelectedNeighborhood('');}}
                    className="mt-10 px-8 py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-primary-600 transition-all shadow-xl"
                  >
                    Clear All Filters
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="grid gap-8">
              {applicationsWithJobs.length > 0 ? (
                applicationsWithJobs.map((app, idx) => (
                  <div key={app.id} className="animate-slide-up" style={{ animationDelay: `${idx * 0.1}s` }}>
                    <div className="group relative">
                      <div className="absolute -inset-1 bg-gradient-to-r from-primary-500/10 to-accent-500/10 rounded-[2.5rem] opacity-0 group-hover:opacity-100 blur transition duration-500" />
                      <div className="relative card p-8 hover:shadow-2xl hover:shadow-primary-500/5 transition-all duration-500 bg-white border-gray-100 rounded-[2.5rem]">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-10">
                          <div className="flex items-center gap-8">
                            <div className="w-20 h-20 bg-gray-50 rounded-[2rem] flex items-center justify-center group-hover:bg-primary-50 transition-all duration-500 group-hover:rotate-6 shadow-inner">
                              <Briefcase className="w-10 h-10 text-gray-300 group-hover:text-primary-500" />
                            </div>
                            <div>
                              <div className="flex items-center gap-3 mb-2">
                                <Link href={`/jobs/${app.job_id}`} className="text-2xl font-black text-gray-900 hover:text-primary-600 transition-colors">
                                  {app.job?.title || 'Unknown Job'}
                                </Link>
                                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" title="Application active" />
                              </div>
                              <div className="flex flex-wrap items-center gap-6 text-gray-500 font-bold text-xs uppercase tracking-[0.15em]">
                                <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary-500" /> {app.job?.neighborhood}</span>
                                <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-gray-400" /> Applied {new Date(app.applied_at).toLocaleDateString()}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center justify-between md:justify-end gap-8 border-t md:border-none pt-8 md:pt-0">
                            <div className="text-right hidden sm:block">
                              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Current Status</p>
                              <div className={cn(
                                "px-6 py-2 rounded-2xl text-xs font-black uppercase tracking-[0.2em] shadow-sm inline-block",
                                app.status === 'accepted' ? "bg-emerald-500/10 text-emerald-600 border border-emerald-500/20" :
                                app.status === 'pending' ? "bg-amber-500/10 text-amber-600 border border-amber-500/20" :
                                "bg-red-500/10 text-red-600 border border-red-500/20"
                              )}>
                                {app.status}
                              </div>
                            </div>
                            <Link 
                              href={`/jobs/${app.job_id}`}
                              className="w-14 h-14 flex items-center justify-center bg-[#0f172a] text-white rounded-[1.2rem] hover:bg-primary-600 transition-all shadow-xl shadow-black/10 hover:shadow-primary-500/20 group/btn"
                            >
                              <ArrowRight className="w-6 h-6 group-hover/btn:translate-x-1 transition-transform" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-32 bg-gray-50/50 rounded-[4rem] border-4 border-dashed border-gray-100">
                  <div className="w-24 h-24 bg-white rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 shadow-2xl">
                    <TrendingUp className="w-10 h-10 text-gray-200" />
                  </div>
                  <h3 className="text-3xl font-black text-gray-900 tracking-tight">No history yet</h3>
                  <p className="text-gray-400 mt-3 text-lg font-medium mb-10">Ready to make your first move? Opportunities are waiting.</p>
                  <button
                    onClick={() => setActiveTab('jobs')}
                    className="bg-primary-600 text-white px-10 py-4 rounded-[1.5rem] font-bold hover:scale-105 transition-all shadow-2xl shadow-primary-500/20"
                  >
                    Explore Opportunities
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
