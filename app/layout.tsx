import type { Metadata } from 'next'
import './globals.css'
import { ErrorBoundaryWrapper } from '@/components/ErrorBoundaryWrapper'

export const metadata: Metadata = {
  title: 'CityWorks - Find Local Jobs Fast',
  description: 'Connect youth with local short-term jobs and entry-level work based on skills and availability, not CVs.',
  keywords: ['jobs', 'youth employment', 'local jobs', 'entry-level', 'short-term work'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-gray-50">
        <ErrorBoundaryWrapper>
          {children}
        </ErrorBoundaryWrapper>
      </body>
    </html>
  )
}

