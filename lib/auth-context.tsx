'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { User } from '@/types/database'
import { demoUsers } from '@/lib/demo-data'
import { createClient } from '@/lib/supabase/client'

const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === 'true'

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<{ error?: string }>
  signup: (email: string, password: string, name: string, role: 'youth' | 'employer') => Promise<{ error?: string }>
  logout: () => void
  updateProfile: (updates: Partial<User>) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const supabase = isDemoMode ? null : createClient()

  useEffect(() => {
    if (isDemoMode) {
      // Demo mode: use localStorage
      try {
        const savedUser = localStorage.getItem('cityworks_user')
        if (savedUser) {
          setUser(JSON.parse(savedUser))
        }
      } catch (e) {
        // localStorage not available
      }
      setLoading(false)
    } else {
      // Supabase mode
      if (!supabase) {
        setLoading(false)
        return
      }
      
      const getUser = async () => {
        try {
          const { data: { session } } = await supabase.auth.getSession()
          if (session?.user) {
            const { data: profile } = await supabase
              .from('users')
              .select('*')
              .eq('id', session.user.id)
              .single()
            if (profile) setUser(profile)
          }
        } catch (e) {
          console.error('Auth error:', e)
        } finally {
          setLoading(false)
        }
      }
      getUser()
    }
  }, [])

  const login = async (email: string, password: string) => {
    if (isDemoMode) {
      // Demo mode login - accepts any email/password
      try {
        const demoUser = demoUsers.find(u => u.email === email)
        
        if (demoUser) {
          setUser(demoUser)
          localStorage.setItem('cityworks_user', JSON.stringify(demoUser))
          return {}
        }

        // Create new user based on email
        const isEmployer = email.includes('employer') || email.includes('business')
        const newUser: User = {
          id: `user-${Date.now()}`,
          name: email.split('@')[0],
          email,
          role: isEmployer ? 'employer' : 'youth',
          city: 'Addis Ababa',
          neighborhood: null,
          skills: [],
          availability: null,
          created_at: new Date().toISOString(),
        }

        setUser(newUser)
        localStorage.setItem('cityworks_user', JSON.stringify(newUser))
        return {}
      } catch (e) {
        return { error: 'Failed to login' }
      }
    } else {
      // Supabase login
      try {
        const { data, error } = await supabase!.auth.signInWithPassword({ email, password })
        if (error) return { error: error.message }
        
        if (data.user) {
          const { data: profile } = await supabase!
            .from('users')
            .select('*')
            .eq('id', data.user.id)
            .single()
          if (profile) setUser(profile)
        }
        return {}
      } catch (e) {
        return { error: 'Failed to connect to server' }
      }
    }
  }

  const signup = async (email: string, password: string, name: string, role: 'youth' | 'employer') => {
    const trimmedEmail = email.trim().toLowerCase()
    
    if (!trimmedEmail || !trimmedEmail.includes('@') || !trimmedEmail.includes('.')) {
      return { error: 'Please enter a valid email address' }
    }

    if (!password || password.length < 6) {
      return { error: 'Password must be at least 6 characters' }
    }

    if (isDemoMode) {
      // Demo mode signup - instant, no email confirmation
      try {
        const newUser: User = {
          id: `user-${Date.now()}`,
          name: name.trim(),
          email: trimmedEmail,
          role,
          city: 'Addis Ababa',
          neighborhood: null,
          skills: [],
          availability: null,
          created_at: new Date().toISOString(),
        }

        setUser(newUser)
        localStorage.setItem('cityworks_user', JSON.stringify(newUser))
        return {}
      } catch (e) {
        return { error: 'Failed to create account' }
      }
    } else {
      // Supabase signup
      if (!supabase) return { error: 'Database not configured' }
      
      try {
        const { data, error } = await supabase.auth.signUp({
          email: trimmedEmail,
          password,
        })

        if (error) return { error: error.message }

        if (data.user && data.session) {
          await supabase.from('users').insert({
            id: data.user.id,
            name,
            role,
            city: 'Addis Ababa',
          })
          
          setUser({
            id: data.user.id,
            name,
            email: trimmedEmail,
            role,
            city: 'Addis Ababa',
            neighborhood: null,
            skills: [],
            availability: null,
            created_at: new Date().toISOString(),
          })
        } else {
          return { error: 'Please check your email to confirm your account' }
        }

        return {}
      } catch (e) {
        return { error: 'Failed to create account' }
      }
    }
  }

  const logout = async () => {
    if (isDemoMode) {
      setUser(null)
      try { localStorage.removeItem('cityworks_user') } catch (e) {}
    } else {
      if (supabase) await supabase.auth.signOut()
      setUser(null)
    }
  }

  const updateProfile = async (updates: Partial<User>) => {
    if (!user) return

    if (isDemoMode) {
      const updatedUser = { ...user, ...updates }
      setUser(updatedUser)
      try { localStorage.setItem('cityworks_user', JSON.stringify(updatedUser)) } catch (e) {}
    } else {
      if (!supabase) return
      const { error } = await supabase.from('users').update(updates).eq('id', user.id)
      if (!error) setUser({ ...user, ...updates })
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
