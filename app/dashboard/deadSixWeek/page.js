'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'

export default function DeadSixWeek() {
  const router = useRouter()
  const { data: session, status } = useSession()
  const [deadMax, setDeadMax] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (status === 'loading') {
    return <div>Loading...</div>
  }

  if (!session) {
    return <div>Access Denied</div>
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)

    const response = await fetch('/api/dead', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dead_max: Number(deadMax) })
    })

    const result = await response.json()
    setIsSubmitting(false)

    if (!response.ok) {
      alert(result.error || result.message || `Error: ${response.status}`)
      return
    }

    alert(result.message || 'Deadlift max updated successfully!')
    router.push('/dashboard')
  }

  return (
    <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
      <h1 className="text-2xl font-bold mb-4">Deadlift Week 6 Update</h1>
      <p className="mb-4">Enter your new deadlift max after 6 weeks and submit it to update your plan.</p>
      <form onSubmit={handleSubmit}>
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="dead_max">
          New Deadlift Max
        </label>
        <input
          id="dead_max"
          name="dead_max"
          type="number"
          value={deadMax}
          onChange={(e) => setDeadMax(e.target.value)}
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          placeholder="Enter new deadlift max"
          min="45"
        />
        <div className="mt-4 flex gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full"
          >
            {isSubmitting ? 'Submitting...' : 'Update Deadlift Max'}
          </button>
          <button
            type="button"
            onClick={() => router.push('/dashboard')}
            className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-full"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}
