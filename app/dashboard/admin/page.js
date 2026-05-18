'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'

export default function AdminPage() {
  const { data: session, status } = useSession()
  const [adminData, setAdminData] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (status !== 'authenticated') return

    const fetchAdmin = async () => {
      setLoading(true)
      const res = await fetch('/api/admin')
      const payload = await res.json()
      setLoading(false)

      if (!res.ok) {
        setError(payload.error || 'Failed to load admin data')
        return
      }
      setAdminData(payload)
    }

    fetchAdmin()
  }, [status])

  if (status === 'loading') {
    return <div>Loading session...</div>
  }

  if (!session) {
    return <div>You must be signed in to view admin data.</div>
  }

  return (
    <main className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4 text-slate-900">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      {loading && <p>Loading admin data...</p>}
      {error && <p className="text-red-600">{error}</p>}
      {adminData && (
        <div>
          <h2 className="text-xl font-semibold mb-3">Users</h2>
          <pre className="whitespace-pre-wrap bg-slate-100 p-4 rounded mb-6 overflow-x-auto">{JSON.stringify(adminData.users, null, 2)}</pre>
          <h2 className="text-xl font-semibold mb-3">Subscriptions</h2>
          <pre className="whitespace-pre-wrap bg-slate-100 p-4 rounded overflow-x-auto">{JSON.stringify(adminData.subscriptions, null, 2)}</pre>
        </div>
      )}
    </main>
  )
}
