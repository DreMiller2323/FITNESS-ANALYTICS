import Link from 'next/link'
import '../globals.css'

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
        <Link href="/dashboard/signout">Signout</Link>
      </nav>

      <main>
        {children}
      </main>
    </>
  )
}