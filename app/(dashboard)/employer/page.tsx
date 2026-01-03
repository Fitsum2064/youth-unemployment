'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/lib/auth-context'
import { createClient } from '@/lib/supabase/client'
import { demoJobs, demoApplications, demoUsers } from '@/lib/demo-data'
import { Job, Application, User } from '@/types/database'
import { formatPay, getRelativeTime, cn } from '@/lib/utils'
import Link from 'next/link'
import {
  Plus,
  Briefcase,
  Users,
  Clock,
  CheckCircle,
  MapPin,
  ChevronRight,
  Eye,
  X,
  Check,
  TrendingUp,
  Sparkles,
  Zap,
  Building2,
  Calendar,
  MoreHorizontal
} from 'lucide-react'
import { Button } from '@/components/ui/Button'

const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === 'true'

export default function EmployerDashboard() {
  const { user } = useAuth()
  const [jobs, setJobs] = useState<Job[]>([])
  const [applications, setApplications] = useState<(Application & { user?: User; job?: Job })[]>([])
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null)
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'accepted'>('all')
  const [view, setView] = useState<'candidates' | 'jobs'>('candidates')
  const [updatingApp, setUpdatingApp] = useState<string | null>(null)

  useEffect(() => {
    const loadData = async () => {
      if (isDemoMode) {
        try {
          const savedJobs = localStorage.getItem('cityworks_employer_jobs')
          if (savedJobs) {
            setJobs(JSON.parse(savedJobs))
          } else {
            const employerJobs = demoJobs.filter(j => j.employer_id === user?.id || j.employer_id.startsWith('employer'))
            setJobs(employerJobs.slice(0, 4))
          }

          const savedApps = localStorage.getItem('cityworks_applications')
          let allApps: Application[] = savedApps ? JSON.parse(savedApps) : demoApplications
          const enrichedApps = allApps.map(app => ({
            ...app,
            user: demoUsers.find(u => u.id === app.user_id),
            job: demoJobs.find(j => j.id === app.job_id),
          }))
          setApplications(enrichedApps)
        } catch (e) {
          const employerJobs = demoJobs.filter(j => j.employer_id === user?.id || j.employer_id.startsWith('employer'))
          setJobs(employerJobs.slice(0, 4))
          setApplications(demoApplications.map(app => ({
            ...app,
            user: demoUsers.find(u => u.id === app.user_id),
            job: demoJobs.find(j => j.id === app.job_id),
          })))
        }
      } else {
        const supabase = createClient()
        if (!user) return
        try {
          const { data: jobsData, error: jobsError } = await supabase
            .from('jobs')
            .select('*')
            .eq('employer_id', user.id)
            .order('created_at', { ascending: false })

          if (jobsError) setJobs([])
          else setJobs(jobsData || [])

          const jobIds = jobsData?.map(j => j.id) || []
          if (jobIds.length > 0) {
            const { data: appsData, error: appsError } = await supabase
              .from('applications')
              .select('*')
              .in('job_id', jobIds)
              .order('applied_at', { ascending: false })

            if (appsData) {
              const enrichedApps = await Promise.all(
                appsData.map(async (app) => {
                  const { data: userData } = await supabase
                    .from('users')
                    .select('*')
                    .eq('id', app.user_id)
                    .single()
                  const job = jobsData.find(j => j.id === app.job_id)
                  return { ...app, user: userData || undefined, job: job || undefined }
                })
              )
              setApplications(enrichedApps)
            } else setApplications([])
          } else setApplications([])
        } catch (e) {
          setJobs([])
          setApplications([])
        }
      }
    }
    loadData()
  }, [user])

  const handleUpdateApplicationStatus = async (appId: string, status: 'accepted' | 'rejected') => {
    setUpdatingApp(appId)
    try {
      if (isDemoMode) {
        await new Promise(resolve => setTimeout(resolve, 800))
        const updatedApps = applications.map(app =>
          app.id === appId ? { ...app, status } : app
        )
        setApplications(updatedApps)
        try {
          const toSave = updatedApps.map(({ user, job, ...app }) => app)
          localStorage.setItem('cityworks_applications', JSON.stringify(toSave))
        } catch (e) {}
      } else {
        const supabase = createClient()
        const { error } = await supabase
          .from('applications')
          .update({ status })
          .eq('id', appId)
        if (error) {
          alert('Failed to update application status. Please try again.')
          setUpdatingApp(null)
          return
        }
        const updatedApps = applications.map(app =>
          app.id === appId ? { ...app, status } : app
        )
        setApplications(updatedApps)
      }
    } catch (e) {
      alert('An unexpected error occurred. Please try again.')
    } finally {
      setUpdatingApp(null)
    }
  }

  const filteredApplications = applications.filter(a => {
    const matchesJob = selectedJobId ? a.job_id === selectedJobId : true
    const matchesStatus = statusFilter === 'all' ? true : a.status === statusFilter
    return matchesJob && matchesStatus
  })

  const pendingCount = applications.filter(a => a.status === 'pending').length
  const acceptedCount = applications.filter(a => a.status === 'accepted').length

  const stats = [
    { id: 'all', view: 'jobs', label: 'Active Roles', value: jobs.length, icon: Briefcase, color: 'text-accent-400', bg: 'bg-accent-500/10' },
    { id: 'all', view: 'candidates', label: 'Total Talent', value: applications.length, icon: Users, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { id: 'pending', view: 'candidates', label: 'Unreviewed', value: pendingCount, icon: Clock, color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
    { id: 'accepted', view: 'candidates', label: 'Positions Filled', value: acceptedCount, icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  ]

  return (
    <div className="space-y-12 pb-24 max-w-7xl mx-auto">
      {/* Immersive Employer Hero */}
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-r from-accent-600 to-primary-600 rounded-[3rem] blur-2xl opacity-10" />
        <div className="relative overflow-hidden rounded-[3rem] bg-[#0f172a] p-8 md:p-16 text-white shadow-2xl border border-white/5">
          <div className="absolute top-[-20%] left-[-10%] w-96 h-96 bg-accent-500/20 rounded-full blur-[100px] animate-pulse" />
          <div className="absolute bottom-[-20%] right-[-10%] w-72 h-72 bg-primary-500/10 rounded-full blur-[100px] animate-pulse delay-700" />
          
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-12">
            <div className="max-w-2xl animate-scale-in">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold mb-8 backdrop-blur-xl text-accent-400 uppercase tracking-[0.2em]">
                <Building2 className="w-4 h-4" />
                <span>Enterprise Hub</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black leading-[1.1]" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                Scale your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-primary-400">Local Workforce.</span>
              </h1>
              <p className="mt-8 text-xl text-gray-400 font-medium leading-relaxed">
                Welcome, {user?.name}. You have <span className="text-white font-bold">{pendingCount} new applicants</span> waiting for your review across {jobs.length} roles.
              </p>
            </div>

            <Link href="/employer/post" className="shrink-0 animate-scale-in delay-200">
              <div className="group relative p-1 rounded-[2rem] bg-gradient-to-br from-accent-400 to-primary-500 hover:scale-105 transition-transform duration-500">
                <div className="bg-[#0f172a] rounded-[1.9rem] px-10 py-6 flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent-500 rounded-2xl flex items-center justify-center shadow-lg shadow-accent-500/40">
                    <Plus className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-black uppercase tracking-widest text-accent-400">New Posting</p>
                    <p className="text-xl font-bold text-white">Create a Job</p>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Dynamic Scorecards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, i) => {
          const isActive = view === stat.view && statusFilter === stat.id && (stat.id !== 'all' || (stat.label === (view === 'jobs' ? 'Active Roles' : 'Total Talent')))
          
          return (
            <button 
              key={i} 
              onClick={() => {
                setView(stat.view as any)
                setStatusFilter(stat.id as any)
                if (stat.view === 'jobs') setSelectedJobId(null)
              }}
              className="group relative text-left outline-none"
            >
              <div className={cn(
                "absolute inset-0 bg-gray-100 rounded-[2rem] translate-y-2 opacity-0 group-hover:opacity-100 transition-all duration-300",
                isActive && "opacity-100 bg-gray-200 translate-y-1"
              )} />
              <div className={cn(
                "relative card h-full p-8 bg-white border-transparent hover:border-gray-200 transition-all duration-300 hover:-translate-y-1 active:scale-95",
                isActive && "border-accent-200 shadow-xl -translate-y-1"
              )}>
                <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-sm transition-transform group-hover:scale-110", stat.bg)}>
                  <stat.icon className={cn("w-7 h-7", stat.color)} />
                </div>
                <p className="text-4xl font-black text-gray-900 tracking-tight">{stat.value}</p>
                <p className="text-xs font-bold text-gray-400 mt-2 uppercase tracking-[0.2em]">{stat.label}</p>
                
                {isActive && (
                  <div className="absolute top-4 right-4">
                    <div className="w-2 h-2 bg-accent-500 rounded-full animate-pulse" />
                  </div>
                )}
              </div>
            </button>
          )
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-12 items-start pt-8">
        {/* Management Sidebar */}
        <div className="lg:col-span-1 space-y-8">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight">Postings</h2>
            <div className="flex gap-2">
              {statusFilter !== 'all' && (
                <button 
                  onClick={() => setStatusFilter('all')}
                  className="text-[10px] font-black text-gray-400 hover:text-accent-500 uppercase tracking-widest border border-gray-100 px-3 py-1 rounded-full transition-colors"
                >
                  Reset Filter
                </button>
              )}
              <span className="text-[10px] font-black text-primary-500 uppercase tracking-[0.2em] bg-primary-50 px-3 py-1 rounded-full">Management</span>
            </div>
          </div>
          
          <div className="space-y-4">
            <button
              onClick={() => {
                setSelectedJobId(null)
                setStatusFilter('all')
                setView('candidates')
              }}
              className={cn(
                "w-full p-6 rounded-[2rem] text-left transition-all duration-300 flex items-center justify-between group",
                !selectedJobId && statusFilter === 'all' && view === 'candidates' ? "bg-[#0f172a] text-white shadow-2xl" : "bg-white border border-gray-100 text-gray-600 hover:border-accent-200"
              )}
            >
              <div className="flex items-center gap-4">
                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", !selectedJobId && statusFilter === 'all' && view === 'candidates' ? "bg-white/10" : "bg-gray-50")}>
                  <LayoutDashboard className="w-5 h-5" />
                </div>
                <span className="font-bold">Global View</span>
              </div>
              <span className={cn("text-xs font-bold px-3 py-1 rounded-lg", !selectedJobId && statusFilter === 'all' && view === 'candidates' ? "bg-white/10 text-white" : "bg-gray-100 text-gray-400")}>
                {applications.length}
              </span>
            </button>

            {jobs.map((job) => {
              const jobApps = applications.filter(a => a.job_id === job.id)
              const isSelected = selectedJobId === job.id && view === 'candidates'
              
              return (
                <button
                  key={job.id}
                  onClick={() => {
                    setSelectedJobId(job.id)
                    setView('candidates')
                  }}
                  className={cn(
                    "w-full p-6 rounded-[2rem] text-left transition-all duration-500 relative group",
                    isSelected ? "bg-accent-500 text-white shadow-xl shadow-accent-500/20" : "bg-white border border-gray-100 text-gray-600 hover:-translate-x-1"
                  )}
                >
                  <div className="relative z-10">
                    <h3 className="font-black text-lg truncate leading-tight">{job.title}</h3>
                    <div className={cn("flex items-center gap-2 mt-2 text-xs font-bold uppercase tracking-wider", isSelected ? "text-white/70" : "text-gray-400")}>
                      <MapPin className="w-3 h-3" />
                      {job.neighborhood}
                    </div>
                    <div className="flex items-center justify-between mt-6 pt-4 border-t border-current/10">
                      <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Applicants</span>
                      <span className="font-black">{jobApps.length}</span>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Talent Pipeline Feed */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight">
              {view === 'jobs' ? 'My Active Roles' :
               statusFilter === 'pending' ? 'Unreviewed Pipeline' : 
               statusFilter === 'accepted' ? 'Hired Talent' :
               selectedJobId ? 'Role Pipeline' : 'Unified Inbox'}
            </h2>
            <div className="flex items-center gap-2">
               <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                 {view === 'jobs' ? `${jobs.length} Postings` :
                  statusFilter !== 'all' ? `${statusFilter.toUpperCase()}: ` : ''}
                 {view === 'candidates' && `${filteredApplications.length} Candidates`}
               </span>
               <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center"><MoreHorizontal className="w-4 h-4 text-gray-400" /></div>
            </div>
          </div>

          {view === 'jobs' ? (
            <div className="grid gap-6">
              {jobs.map((job, idx) => (
                <div key={job.id} className="animate-slide-up" style={{ animationDelay: `${idx * 0.05}s` }}>
                  <div className="group relative">
                    <div className="absolute -inset-1 bg-gradient-to-r from-accent-500/10 to-primary-500/10 rounded-[2.5rem] opacity-0 group-hover:opacity-100 blur transition duration-500" />
                    <div className="relative card p-8 bg-white border-gray-100 rounded-[2.5rem] hover:shadow-2xl transition-all duration-500">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                        <div className="flex items-center gap-6 flex-1 min-w-0">
                          <div className="w-16 h-16 bg-accent-50 rounded-2xl flex items-center justify-center shrink-0 shadow-sm group-hover:rotate-6 transition-transform">
                            <Briefcase className="w-8 h-8 text-accent-600" />
                          </div>
                          <div className="min-w-0">
                            <h3 className="text-2xl font-black text-gray-900 tracking-tight truncate">{job.title}</h3>
                            <div className="flex items-center gap-4 mt-2">
                              <span className="text-xs font-bold text-gray-400 flex items-center gap-1.5 uppercase tracking-wider">
                                <MapPin className="w-3.5 h-3.5" /> {job.neighborhood}
                              </span>
                              <span className="w-1.5 h-1.5 bg-gray-200 rounded-full" />
                              <span className="text-xs font-bold text-accent-500 flex items-center gap-1.5 uppercase tracking-widest">
                                <Users className="w-3.5 h-3.5" /> {applications.filter(a => a.job_id === job.id).length} Applicants
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <button 
                            onClick={() => {
                              setSelectedJobId(job.id)
                              setView('candidates')
                            }}
                            className="h-14 px-8 bg-gray-50 hover:bg-[#0f172a] hover:text-white rounded-2xl text-xs font-black uppercase tracking-widest transition-all border border-gray-100 shadow-sm"
                          >
                            Manage Applicants
                          </button>
                          <Link 
                            href={`/employer/post?edit=${job.id}`}
                            className="h-14 w-14 bg-white hover:bg-gray-50 text-gray-400 hover:text-gray-900 rounded-2xl flex items-center justify-center transition-all border border-gray-100"
                          >
                            <MoreHorizontal className="w-5 h-5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : filteredApplications.length > 0 ? (
            <div className="grid gap-6">
              {filteredApplications.map((app, idx) => (
                <div key={app.id} className="animate-slide-up" style={{ animationDelay: `${idx * 0.05}s` }}>
                  <div className="group relative">
                    <div className="absolute -inset-1 bg-gradient-to-r from-accent-500/10 to-primary-500/10 rounded-[2.5rem] opacity-0 group-hover:opacity-100 blur transition duration-500" />
                    <div className="relative card p-8 bg-white border-gray-100 rounded-[2.5rem] hover:shadow-2xl transition-all duration-500">
                      <div className="flex flex-col md:flex-row md:items-start gap-8">
                        {/* Candidate Identity */}
                        <div className="relative shrink-0">
                          <div className="w-20 h-20 bg-gradient-to-br from-gray-50 to-gray-100 rounded-[2rem] flex items-center justify-center border-2 border-white shadow-inner group-hover:rotate-3 transition-transform">
                            <span className="text-3xl font-black text-gray-300 group-hover:text-accent-500 transition-colors">
                              {app.user?.name?.charAt(0) || '?'}
                            </span>
                          </div>
                          {app.status === 'pending' && (
                            <div className="absolute -top-1 -right-1 w-5 h-5 bg-yellow-400 rounded-full border-4 border-white animate-pulse" />
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                            <div>
                              <h3 className="text-2xl font-black text-gray-900 tracking-tight leading-none mb-2">{app.user?.name || 'Unknown'}</h3>
                              <p className="text-sm font-bold text-gray-400 uppercase tracking-[0.15em]">
                                Applied for <span className="text-accent-500">{app.job?.title || 'Unknown Job'}</span>
                              </p>
                            </div>
                            <div className={cn(
                              "px-6 py-2 rounded-2xl text-xs font-black uppercase tracking-[0.2em] self-start shadow-sm",
                              app.status === 'accepted' ? "bg-emerald-500/10 text-emerald-600 border border-emerald-500/20" :
                              app.status === 'pending' ? "bg-amber-500/10 text-amber-600 border border-amber-500/20" :
                              "bg-red-500/10 text-red-600 border border-red-500/20"
                            )}>
                              {app.status}
                            </div>
                          </div>

                          {/* Candidate Meta */}
                          <div className="grid sm:grid-cols-2 gap-6 mb-8 p-6 bg-gray-50/50 rounded-[1.5rem] border border-gray-100/50">
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2"><Sparkles className="w-3 h-3" /> Expertise</p>
                                <span className="text-[9px] font-bold text-accent-500 uppercase">Top 3</span>
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {app.user?.skills?.slice(0, 3).map((skill) => (
                                  <button 
                                    key={skill} 
                                    className="px-3 py-1 bg-white border border-gray-200 text-[11px] font-bold rounded-lg text-gray-600 hover:border-accent-500 hover:text-accent-600 hover:scale-105 active:scale-95 transition-all shadow-sm"
                                    onClick={() => alert(`Showing other candidates with "${skill}" skill...`)}
                                  >
                                    {skill}
                                  </button>
                                ))}
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2"><Calendar className="w-3 h-3" /> Schedule</p>
                                <div className="flex gap-1">
                                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => {
                                    const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
                                    const isAvailable = app.user?.availability?.days.includes(dayNames[i]);
                                    return (
                                      <div 
                                        key={i} 
                                        title={dayNames[i]}
                                        className={cn(
                                          "w-4 h-4 rounded-md flex items-center justify-center text-[8px] font-black transition-all",
                                          isAvailable ? "bg-emerald-500 text-white shadow-sm scale-110" : "bg-gray-200 text-gray-400 opacity-50"
                                        )}
                                      >
                                        {day}
                                      </div>
                                    )
                                  })}
                                </div>
                              </div>
                              <button 
                                className="w-full text-left group/sched"
                                onClick={() => alert(`Full Schedule Details:\nDays: ${app.user?.availability?.days.join(', ')}\nHours: ${app.user?.availability?.hours}`)}
                              >
                                <p className="text-xs font-bold text-gray-600 leading-relaxed group-hover/sched:text-accent-600 transition-colors">
                                  {app.user?.availability?.days.join(', ')} <br />
                                  <span className="text-gray-400 font-medium group-hover/sched:text-accent-400">{app.user?.availability?.hours}</span>
                                </p>
                              </button>
                            </div>
                          </div>

                          {/* Decision Actions */}
                          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2 italic">
                              <Clock className="w-3 h-3" />
                              Received {getRelativeTime(app.applied_at)}
                            </p>
                            
                            {app.status === 'pending' && (
                              <div className="flex items-center gap-3 w-full sm:w-auto">
                                <button
                                  onClick={() => handleUpdateApplicationStatus(app.id, 'accepted')}
                                  disabled={updatingApp === app.id}
                                  className="flex-1 sm:flex-none h-14 px-8 bg-[#0f172a] hover:bg-black text-white rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-xl shadow-black/10 flex items-center justify-center gap-3 disabled:opacity-50"
                                >
                                  {updatingApp === app.id ? (
                                    <RefreshCw className="w-4 h-4 animate-spin" />
                                  ) : (
                                    <>
                                      <Check className="w-4 h-4" />
                                      Hire Talent
                                    </>
                                  )}
                                </button>
                                <button
                                  onClick={() => handleUpdateApplicationStatus(app.id, 'rejected')}
                                  disabled={updatingApp === app.id}
                                  className="h-14 w-14 bg-gray-50 hover:bg-red-50 text-gray-400 hover:text-red-500 rounded-2xl flex items-center justify-center transition-all border border-gray-100"
                                >
                                  <X className="w-5 h-5" />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-32 bg-gray-50/50 rounded-[4rem] border-4 border-dashed border-gray-100">
              <div className="w-24 h-24 bg-white rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 shadow-2xl">
                <Users className="w-10 h-10 text-gray-200" />
              </div>
              <h3 className="text-3xl font-black text-gray-900 tracking-tight">Pipeline Empty</h3>
              <p className="text-gray-400 mt-3 text-lg font-medium">No one has entered your talent pipeline yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function LayoutDashboard(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="7" height="9" x="3" y="3" rx="1" />
      <rect width="7" height="5" x="14" y="3" rx="1" />
      <rect width="7" height="9" x="14" y="12" rx="1" />
      <rect width="7" height="5" x="3" y="16" rx="1" />
    </svg>
  )
}

function RefreshCw(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M3 21v-5h5" />
    </svg>
  )
}
