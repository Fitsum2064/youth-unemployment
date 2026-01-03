'use client'

import { Job } from '@/types/database'
import { formatPay, getRelativeTime, cn } from '@/lib/utils'
import { MapPin, Clock, DollarSign, Briefcase, Zap, ArrowRight, Star } from 'lucide-react'
import Link from 'next/link'

interface JobCardProps {
  job: Job
  showApplyButton?: boolean
  onApply?: (jobId: string) => void
  isApplied?: boolean
  isApplying?: boolean
}

export function JobCard({ job, showApplyButton = true, onApply, isApplied, isApplying }: JobCardProps) {
  return (
    <div className="group relative">
      {/* Glow Effect on Hover */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-primary-500 to-accent-500 rounded-[2rem] opacity-0 group-hover:opacity-20 blur transition duration-500" />
      
      <div className="relative flex flex-col h-full bg-white border border-gray-100 rounded-[2rem] p-8 transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-primary-500/10">
        {/* Top Section: Icon & Status */}
        <div className="flex items-center justify-between mb-6">
          <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center group-hover:bg-primary-50 transition-colors duration-500">
            <Briefcase className="w-7 h-7 text-gray-400 group-hover:text-primary-600 transition-colors" />
          </div>
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-1 text-amber-500 mb-1">
              <Star className="w-3 h-3 fill-current" />
              <span className="text-[10px] font-black uppercase tracking-widest">Premium</span>
            </div>
            <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-widest rounded-full border border-emerald-100">
              Active
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="flex-grow">
          <Link href={`/jobs/${job.id}`} className="block group/title">
            <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight group-hover/title:text-primary-600 transition-colors">
              {job.title}
            </h3>
          </Link>
          
          <div className="flex items-center gap-3 text-sm text-gray-500 font-medium mb-4">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-primary-500" />
              {job.neighborhood}
            </span>
            <span className="w-1.5 h-1.5 bg-gray-200 rounded-full" />
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-gray-400" />
              {getRelativeTime(job.created_at)}
            </span>
          </div>

          <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 mb-6">
            {job.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {job.skills_required.slice(0, 2).map((skill) => (
              <span key={skill} className="px-3 py-1 bg-gray-50 text-gray-600 text-[11px] font-bold rounded-lg border border-gray-100 group-hover:bg-white group-hover:border-primary-100 transition-colors">
                {skill}
              </span>
            ))}
            {job.skills_required.length > 2 && (
              <span className="px-3 py-1 bg-gray-50 text-gray-400 text-[11px] font-bold rounded-lg border border-gray-100">
                +{job.skills_required.length - 2}
              </span>
            )}
          </div>
        </div>

        {/* Footer: Pay & Action */}
        <div className="flex items-center justify-between pt-6 border-t border-gray-50">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">Budget</span>
            <span className="text-lg font-black text-gray-900">
              {formatPay(job.pay, job.pay_type)}
            </span>
          </div>

          {showApplyButton && (
            isApplied ? (
              <div className="flex items-center gap-2 text-primary-600 font-bold text-sm">
                <Zap className="w-4 h-4 fill-current" />
                Applied
              </div>
            ) : (
              <button
                onClick={(e) => {
                  e.preventDefault()
                  onApply?.(job.id)
                }}
                disabled={isApplying}
                className="relative overflow-hidden bg-gray-900 text-white px-6 py-3 rounded-xl font-bold text-sm group-hover:bg-primary-600 transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-50 flex items-center gap-2"
              >
                {isApplying ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Wait...
                  </span>
                ) : (
                  <>
                    Apply
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            )
          )}
        </div>
      </div>
    </div>
  )
}
