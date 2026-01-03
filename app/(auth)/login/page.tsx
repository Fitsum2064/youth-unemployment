'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Briefcase, Mail, Lock, ArrowRight, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useAuth } from '@/lib/auth-context'

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [isForgotPassword, setIsForgotPassword] = useState(false)
  const [isResetSent, setIsResetSent] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const result = await login(email, password)
    
    if (result.error) {
      setError(result.error)
      setLoading(false)
      return
    }

    // Check if email suggests employer or youth
    const isEmployer = email.includes('employer') || email.includes('business') || email.includes('cafe') || email.includes('shop') || email.includes('market')
    router.push(isEmployer ? '/employer' : '/youth')
  }

  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsResetSent(true)
    setLoading(false)
  }

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-12 relative overflow-hidden bg-[#0f172a]">
      {/* Decorative background circles */}
      <div className="absolute top-[10%] left-[20%] w-64 h-64 bg-blue-900/40 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-[10%] right-[20%] w-80 h-80 bg-blue-800/30 rounded-full blur-3xl animate-pulse delay-1000" />
      
      <div className="w-full max-w-md relative z-10 flex flex-col items-center">
        {/* Glassmorphism Container */}
        <div className="w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] p-10 shadow-2xl relative overflow-visible transition-all duration-500">
          
          {!isForgotPassword ? (
            <div className="animate-scale-in">
              <div className="mb-10">
                <h1 className="text-4xl font-serif text-white uppercase tracking-widest text-left">
                  Login
                </h1>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-sm text-red-400">
                    {error}
                  </div>
                )}

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 ml-1">Username / Email</label>
                  <Input
                    id="email"
                    type="email"
                    placeholder=" "
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-white/5 border-none h-14 rounded-xl text-white placeholder:text-gray-600 focus:ring-1 focus:ring-white/20"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 ml-1">Password</label>
                  <Input
                    id="password"
                    type="password"
                    placeholder=" "
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-white/5 border-none h-14 rounded-xl text-white placeholder:text-gray-600 focus:ring-1 focus:ring-white/20"
                    required
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full h-14 bg-[#1e293b] hover:bg-[#334155] text-white rounded-xl uppercase tracking-widest text-sm font-bold border border-white/5 shadow-inner" 
                  loading={loading}
                >
                  Submit
                </Button>
              </form>

              <div className="mt-8 flex justify-between items-center text-[10px] uppercase tracking-widest font-medium text-gray-400">
                <Link href="/signup" className="hover:text-white transition-colors">
                  Register
                </Link>
                <button 
                  onClick={() => setIsForgotPassword(true)}
                  className="hover:text-white transition-colors"
                >
                  Forgot Password
                </button>
              </div>
            </div>
          ) : (
            <div className="animate-scale-in">
              <div className="mb-10">
                <h1 className="text-3xl font-serif text-white uppercase tracking-widest text-left">
                  Reset
                </h1>
                <p className="text-xs text-gray-400 mt-2 uppercase tracking-wider">Password Recovery</p>
              </div>

              {!isResetSent ? (
                <form onSubmit={handleForgotSubmit} className="space-y-6">
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Enter your email address and we'll send you a link to reset your password.
                  </p>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 ml-1">Email Address</label>
                    <Input
                      id="reset-email"
                      type="email"
                      placeholder=" "
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-white/5 border-none h-14 rounded-xl text-white placeholder:text-gray-600 focus:ring-1 focus:ring-white/20"
                      required
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full h-14 bg-[#1e293b] hover:bg-[#334155] text-white rounded-xl uppercase tracking-widest text-sm font-bold border border-white/5 shadow-inner" 
                    loading={loading}
                  >
                    Send Reset Link
                  </Button>
                </form>
              ) : (
                <div className="space-y-8 text-center py-4">
                  <div className="flex justify-center">
                    <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center animate-bounce">
                      <CheckCircle2 className="w-8 h-8 text-green-400" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-white tracking-wide">Check your inbox</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      If an account exists for <span className="text-white font-medium">{email}</span>, you will receive a password reset link shortly.
                    </p>
                  </div>
                </div>
              )}

              <div className="mt-10 text-center">
                <button 
                  onClick={() => {
                    setIsForgotPassword(false);
                    setIsResetSent(false);
                  }}
                  className="text-[10px] uppercase tracking-widest font-medium text-gray-400 hover:text-white transition-colors flex items-center justify-center gap-2 mx-auto"
                >
                  <ArrowRight className="w-3 h-3 rotate-180" />
                  Back to Login
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
