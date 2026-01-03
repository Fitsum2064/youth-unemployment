import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  // For demo mode, allow all routes
  const demoMode = process.env.NEXT_PUBLIC_DEMO_MODE === 'true'
  
  if (demoMode) {
    return NextResponse.next()
  }

  // In production with Supabase, check authentication
  try {
    const { updateSession } = await import('@/lib/supabase/middleware')
    return updateSession(request)
  } catch (error) {
    // If Supabase middleware fails, fall back to allowing all routes
    console.warn('Supabase middleware not available, allowing all routes')
    return NextResponse.next()
  }
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}

