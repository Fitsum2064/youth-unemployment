'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { createClient } from '@/lib/supabase/client'
import { JobMap } from '@/components/JobMap'
import { Button } from '@/components/ui/Button'
import { demoJobs, demoUsers, demoApplications } from '@/lib/demo-data'
import { Job, Application, User } from '@/types/database'
import { formatPay, getRelativeTime } from '@/lib/utils'
import {
  ArrowLeft,
  MapPin,
  Clock,
  DollarSign,
  Building2,
  CheckCircle,
  Share2,
  Bookmark,
} from 'lucide-react'

const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === 'true'

export default function JobDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const jobId = params.id as string

  const [job, setJob] = useState<(Job & { employer?: User }) | null>(null)
  const [hasApplied, setHasApplied] = useState(false)
  const [applying, setApplying] = useState(false)
  const [applications, setApplications] = useState<Application[]>([])

  useEffect(() => {
    const loadData = async () => {
      if (isDemoMode) {
        // Demo mode: load from demo data
        const foundJob = demoJobs.find(j => j.id === jobId)
        if (foundJob) {
          const employer = demoUsers.find(u => u.id === foundJob.employer_id)
          setJob({ ...foundJob, employer })
        }

        // Check if user has applied
        try {
          const savedApps = localStorage.getItem('cityworks_applications')
          if (savedApps) {
            const apps = JSON.parse(savedApps)
            setApplications(apps)
            setHasApplied(apps.some((a: Application) => a.job_id === jobId))
          } else {
            const hasExisting = demoApplications.some(a => a.job_id === jobId && a.user_id === user?.id)
            setHasApplied(hasExisting)
          }
        } catch (e) {
          const hasExisting = demoApplications.some(a => a.job_id === jobId && a.user_id === user?.id)
          setHasApplied(hasExisting)
        }
      } else {
        // Supabase mode: load from cloud database
        const supabase = createClient()
        
        try {
          // Load job
          const { data: jobData, error: jobError } = await supabase
            .from('jobs')
            .select('*')
            .eq('id', jobId)
            .single()

          if (jobError) {
            console.error('Error loading job:', jobError)
            setJob(null)
          } else if (jobData) {
            // Load employer data
            const { data: employerData } = await supabase
              .from('users')
              .select('*')
              .eq('id', jobData.employer_id)
              .single()

            setJob({
              id: jobData.id,
              title: jobData.title,
              description: jobData.description,
              city: jobData.city,
              neighborhood: jobData.neighborhood,
              address: jobData.address,
              latitude: jobData.latitude,
              longitude: jobData.longitude,
              skills_required: jobData.skills_required,
              pay: jobData.pay,
              pay_type: jobData.pay_type,
              employer_id: jobData.employer_id,
              status: jobData.status,
              created_at: jobData.created_at,
              employer: employerData || undefined,
            })
          }

          // Check if user has applied
          if (user) {
            const { data: appsData, error: appsError } = await supabase
              .from('applications')
              .select('*')
              .eq('job_id', jobId)
              .eq('user_id', user.id)
              .single()

            if (appsError && appsError.code !== 'PGRST116') {
              // PGRST116 = no rows returned, which is fine
              console.error('Error checking application:', appsError)
            } else {
              setHasApplied(!!appsData)
            }

            // Load all applications for this job (for state management)
            const { data: allAppsData } = await supabase
              .from('applications')
              .select('*')
              .eq('job_id', jobId)

            if (allAppsData) {
              setApplications(allAppsData)
            }
          }
        } catch (e) {
          console.error('Error loading job data:', e)
          setJob(null)
        }
      }
    }

    loadData()
  }, [jobId, user])

  const handleApply = async () => {
    if (!user || hasApplied) return

    setApplying(true)
    
    try {
      if (isDemoMode) {
        // Demo mode: save to localStorage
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
        } catch (e) {
          console.warn('Could not save to localStorage:', e)
        }

        setHasApplied(true)
      } else {
        // Supabase mode: save to cloud database
        const supabase = createClient()
        
        const { data, error } = await supabase
          .from('applications')
          .insert({
            job_id: jobId,
            user_id: user.id,
            status: 'pending',
          })
          .select()
          .single()

        if (error) {
          console.error('Error applying to job:', error)
          // Check if it's a duplicate application error
          if (error.code === '23505') {
            alert('You have already applied to this job')
          } else {
            alert('Failed to apply. Please try again.')
          }
          setApplying(false)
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
          setHasApplied(true)
        }
      }
    } catch (e) {
      console.error('Error applying to job:', e)
      alert('An unexpected error occurred. Please try again.')
    } finally {
      setApplying(false)
    }
  }

  if (!job) {
    return (
      <div className="max-w-3xl mx-auto">
        <div className="card p-12 text-center">
          <p className="text-gray-500">Job not found</p>
          <Link href="/youth" className="btn-primary mt-4 inline-block">
            Back to Jobs
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back to Jobs</span>
      </button>

      {/* Job Header */}
      <div className="card p-8">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              {job.title}
            </h1>
            <div className="flex items-center gap-4 mt-2 text-gray-600">
              <span className="flex items-center gap-1">
                <Building2 className="w-4 h-4" />
                {job.employer?.name || 'Unknown Employer'}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {job.neighborhood}, {job.city}
              </span>
            </div>
          </div>
          <span className="status-open">Open</span>
        </div>

        {/* Key Info */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-xl mb-6">
          <div>
            <p className="text-sm text-gray-500">Pay</p>
            <p className="text-lg font-semibold text-primary-600">
              {formatPay(job.pay, job.pay_type)}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Posted</p>
            <p className="text-lg font-semibold text-gray-900">
              {getRelativeTime(job.created_at)}
            </p>
          </div>
          <div className="col-span-2 md:col-span-1">
            <p className="text-sm text-gray-500">Location</p>
            <p className="text-lg font-semibold text-gray-900">
              {job.address || job.neighborhood}
            </p>
          </div>
        </div>

        {/* Skills Required */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Skills Required</h3>
          <div className="flex flex-wrap gap-2">
            {job.skills_required.map((skill) => (
              <span key={skill} className="skill-badge">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="mb-8">
          <h3 className="text-sm font-medium text-gray-700 mb-3">About This Job</h3>
          <p className="text-gray-600 leading-relaxed">{job.description}</p>
        </div>

        {/* Apply Section */}
        {user?.role === 'youth' && (
          <div className="flex items-center justify-between pt-6 border-t border-gray-100">
            <div className="flex items-center gap-3">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-400 hover:text-gray-600">
                <Bookmark className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-400 hover:text-gray-600">
                <Share2 className="w-5 h-5" />
              </button>
            </div>

            {hasApplied ? (
              <div className="flex items-center gap-2 text-primary-600">
                <CheckCircle className="w-5 h-5" />
                <span className="font-medium">Application Submitted</span>
              </div>
            ) : (
              <Button onClick={handleApply} loading={applying} size="lg">
                Apply Now
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Map */}
      {job.latitude && job.longitude && (
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Location</h3>
          <JobMap
            latitude={job.latitude}
            longitude={job.longitude}
            title={job.title}
            address={job.address || undefined}
          />
          {job.address && (
            <p className="text-sm text-gray-500 mt-3 flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              {job.address}
            </p>
          )}
        </div>
      )}

      {/* Employer Info */}
      {job.employer && (
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">About the Employer</h3>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center">
              <Building2 className="w-7 h-7 text-primary-600" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">{job.employer.name}</p>
              <p className="text-sm text-gray-500">{job.employer.neighborhood}, {job.employer.city}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

