import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const next = searchParams.get('next') ?? '/'

  if (code) {
    const supabase = createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    
    if (!error) {
      // Get the user to determine their role and redirect appropriately
      const { data: { user } } = await supabase.auth.getUser()
      
      if (user) {
        // Check if user has a profile
        const { data: profile } = await supabase
          .from('users')
          .select('role')
          .eq('id', user.id)
          .single()
        
        if (profile) {
          // Redirect based on role
          const redirectUrl = profile.role === 'employer' ? '/employer' : '/youth'
          return NextResponse.redirect(`${origin}${redirectUrl}`)
        }
      }
      
      // Default redirect to login if no profile found
      return NextResponse.redirect(`${origin}/login`)
    }
  }

  // Return to login page with error
  return NextResponse.redirect(`${origin}/login?error=Could not authenticate`)
}

