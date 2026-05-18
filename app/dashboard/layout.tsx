import Link from 'next/link'
import '../globals.css'
import { SessionProvider } from "next-auth/react"
import { Suspense } from 'react'
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <nav className='topnav'>
        <Link href="/dashboard">Fitness Intake Form</Link>
        <Link href="/dashboard/fitnessPlan">Fitness Plan</Link>
        <Link href="/dashboard/benchSixWeek">Bench Week 6</Link>
        <Link href="/dashboard/squatSixWeek">Squat Week 6</Link>
        <Link href="/dashboard/deadSixWeek">Deadlift Week 6</Link>
        <Link href="/dashboard/stats">Analytics</Link>
        <Link href="/dashboard/signout">Signout</Link>
      </nav>

      <main>

      <SessionProvider>
        <Suspense>
      {children}
      </Suspense>
     </SessionProvider>
      </main>
    </>
  )
}