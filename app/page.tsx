'use client'

import Link from 'next/link'
import { 
  Briefcase, 
  MapPin, 
  Clock, 
  Users, 
  Zap, 
  CheckCircle2, 
  ArrowRight,
  Star,
  TrendingUp,
  Shield
} from 'lucide-react'
import { Header } from '@/components/Header'
import { AuthProvider, useAuth } from '@/lib/auth-context'
import { InteractiveJobPost } from '@/components/InteractiveJobPost'
import { InteractiveHeroCards } from '@/components/InteractiveHeroCards'

function LandingContent() {
  const { user, logout } = useAuth()

  return (
    <div className="min-h-screen bg-white">
      {/* Top Teal Navigation */}
      <nav className="bg-[#005a5a] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-6 flex items-center justify-between">
            <h1 className="text-2xl font-bold tracking-tight uppercase">Youth Unemployement Solving Platform</h1>
            <div className="hidden md:flex items-center gap-6 text-sm font-medium">
              <Link href="/login" className="hover:underline">Sign In</Link>
              <Link href="/signup" className="bg-white text-[#005a5a] px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors">Get Started</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Sub-header Information Bar */}
      <div className="bg-gray-100 border-b border-gray-200 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-end items-center gap-x-6 text-[13px] text-gray-700">
          <span className="font-medium mr-auto hidden md:block border-r border-gray-300 pr-6 uppercase tracking-wider text-gray-500">Unemployment Insurance Information</span>
          <Link href="/signup" className="hover:underline underline md:no-underline decoration-gray-400">File a Claim for Benefits</Link>
          <span className="hidden md:inline text-gray-300">|</span>
          <Link href="/login" className="hover:underline underline md:no-underline decoration-gray-400">Certify for Weekly Benefits</Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[500px] flex items-center">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop")',
            backgroundSize: 'cover',
            backgroundPosition: 'center 20%',
          }}
        />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="max-w-lg bg-black/80 backdrop-blur-md p-10 rounded-xl border border-white/10 shadow-2xl">
            <div className="flex items-center gap-2 text-yellow-400 text-sm font-bold uppercase tracking-widest mb-4">
              <span className="text-lg">‹</span>
              Unemployment Insurance Assistance
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-8" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              Certify for Weekly Unemployment Insurance Benefits
            </h2>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row gap-16">
          {/* Side Nav */}
          <aside className="w-full md:w-64 flex-shrink-0">
            <h3 className="text-xl font-bold text-gray-900 border-b-4 border-[#005a5a] pb-2 mb-6">On this page</h3>
            <nav className="space-y-4">
              <Link href="#" className="block text-[#005a5a] font-bold hover:underline">Overview</Link>
            </nav>
          </aside>

          {/* Overview Section */}
          <div className="flex-1">
            <h2 className="text-4xl font-bold text-[#005a5a] mb-8" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              Overview
            </h2>
            <div className="prose prose-lg max-w-none text-gray-600 space-y-6">
              <p className="text-xl leading-relaxed">
                If you have applied for unemployment insurance benefits, you must certify for benefits each week that you are unemployed and meet the eligibility requirements.
              </p>
              <p>
                Certifying is the process of answering a series of questions to confirm that you were still unemployed during the past week and that you were able, available, and actively seeking work.
              </p>
              
              <div className="grid md:grid-cols-2 gap-8 mt-12">
                <div className="p-8 bg-gray-50 rounded-2xl border border-gray-100">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">New to CityWorks?</h4>
                  <p className="mb-6">Start your journey today by creating an account and discovering local opportunities.</p>
                  <Link href="/signup" className="inline-flex items-center gap-2 text-[#005a5a] font-bold hover:underline">
                    Create an account <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="p-8 bg-[#005a5a]/5 rounded-2xl border border-[#005a5a]/10">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">Already have a claim?</h4>
                  <p className="mb-6">Sign in to your dashboard to certify for your weekly benefits or check your status.</p>
                  <Link href="/login" className="inline-flex items-center gap-2 text-[#005a5a] font-bold hover:underline">
                    Sign in to your account <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-xl font-bold uppercase tracking-tight">Youth Unemployement Solving Platform</div>
            <div className="flex gap-8 text-sm text-gray-400">
              <Link href="#" className="hover:text-white">Privacy Policy</Link>
              <Link href="#" className="hover:text-white">Terms of Service</Link>
              <Link href="#" className="hover:text-white">Contact Us</Link>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
            © 2026 CityWorks / Youth Unemployement Solving Platform. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}

export default function LandingPage() {
  return (
    <AuthProvider>
      <LandingContent />
    </AuthProvider>
  )
}

