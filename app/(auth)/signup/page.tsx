'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Briefcase, Mail, Lock, User, ArrowRight, Users, Building2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useAuth } from '@/lib/auth-context'
import { cn } from '@/lib/utils'

export default function SignupPage() {
  const router = useRouter()
  const { signup } = useAuth()
  const [step, setStep] = useState<'role' | 'details'>('role')
  const [role, setRole] = useState<'youth' | 'employer' | null>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleRoleSelect = (selectedRole: 'youth' | 'employer') => {
    setRole(selectedRole)
    setStep('details')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!role) return

    // Basic validation
    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    
    if (!trimmedName) {
      setError('Please enter your name')
      return
    }

    if (!trimmedEmail) {
      setError('Please enter your email address')
      return
    }

    // Simple email validation - just check for @ and .
    if (!trimmedEmail.includes('@') || !trimmedEmail.includes('.') || trimmedEmail.length < 5) {
      setError('Please enter a valid email address (e.g., name@example.com)')
      return
    }

    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setLoading(true)
    setError('')

    try {
      const result = await signup(email.trim(), password, name.trim(), role)
      
      if (result.error) {
        setError(result.error)
        setLoading(false)
        return
      }

      // Small delay to ensure state is updated
      await new Promise(resolve => setTimeout(resolve, 100))
      
      router.push(role === 'youth' ? '/youth/profile' : '/employer')
    } catch (err: any) {
      console.error('Signup error:', err)
      setError(err?.message || 'Something went wrong. Please try again.')
      setLoading(false)
    }
  }

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-12 relative overflow-hidden bg-[#0f172a]">
      {/* Decorative background circles */}
      <div className="absolute top-[5%] right-[15%] w-72 h-72 bg-blue-900/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-[5%] left-[15%] w-96 h-96 bg-blue-800/20 rounded-full blur-3xl animate-pulse delay-1000" />
      
      <div className="w-full max-w-md relative z-10 flex flex-col items-center">
        {/* Glassmorphism Container */}
        <div className="w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] p-10 shadow-2xl relative overflow-visible transition-all duration-500 hover:scale-[1.01]">
          
          <div className="mb-8">
            <h1 className="text-3xl font-serif text-white uppercase tracking-widest text-left">
              Register
            </h1>
          </div>

          {step === 'role' ? (
            <div className="space-y-4 animate-scale-in">
              <button
                onClick={() => handleRoleSelect('youth')}
                className="w-full bg-white/5 border border-white/10 p-6 rounded-2xl text-left hover:bg-white/10 transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                    <Users className="w-6 h-6 text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white">Looking for work</h3>
                    <p className="text-xs text-gray-400 mt-1">Find local jobs that match your skills</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
                </div>
              </button>

              <button
                onClick={() => handleRoleSelect('employer')}
                className="w-full bg-white/5 border border-white/10 p-6 rounded-2xl text-left hover:bg-white/10 transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent-500/20 rounded-xl flex items-center justify-center group-hover:bg-accent-500/30 transition-colors">
                    <Building2 className="w-6 h-6 text-accent-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white">I'm hiring</h3>
                    <p className="text-xs text-gray-400 mt-1">Post jobs and find local youth</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
                </div>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 animate-scale-in">
              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-sm text-red-400">
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 ml-1">Full Name</label>
                <Input
                  id="name"
                  type="text"
                  placeholder=" "
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-white/5 border-none h-14 rounded-xl text-white focus:ring-1 focus:ring-white/20"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 ml-1">Email Address</label>
                <Input
                  id="email"
                  type="email"
                  placeholder=" "
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/5 border-none h-14 rounded-xl text-white focus:ring-1 focus:ring-white/20"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 ml-1">Create Password</label>
                <Input
                  id="password"
                  type="password"
                  placeholder=" "
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-white/5 border-none h-14 rounded-xl text-white focus:ring-1 focus:ring-white/20"
                  required
                />
              </div>

              <Button 
                type="submit" 
                className="w-full h-14 bg-[#1e293b] hover:bg-[#334155] text-white rounded-xl uppercase tracking-widest text-sm font-bold border border-white/5 shadow-inner" 
                loading={loading}
              >
                Create Account
              </Button>
              
              <button
                type="button"
                onClick={() => setStep('role')}
                className="w-full text-[10px] uppercase tracking-widest text-gray-500 hover:text-white transition-colors"
              >
                ← Back to role selection
              </button>
            </form>
          )}

          <div className="mt-8 text-center">
            <Link href="/login" className="text-[10px] uppercase tracking-widest font-medium text-gray-400 hover:text-white transition-colors">
              Already have an account? Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
