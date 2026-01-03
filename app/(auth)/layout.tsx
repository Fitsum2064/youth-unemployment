import { AuthProvider } from '@/lib/auth-context'

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthProvider>
      <div className="min-h-screen gradient-mesh pattern-grid">
        <div className="min-h-screen flex flex-col">
          {children}
        </div>
      </div>
    </AuthProvider>
  )
}

