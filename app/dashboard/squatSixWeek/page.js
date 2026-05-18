'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'

export default function SquatSixWeek() {
  const router = useRouter()
  const { data: session, status } = useSession()
  const [squatMax, setSquatMax] = useState('')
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

    const response = await fetch('/api/squat', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ squat_max: Number(squatMax) })
    })

    const result = await response.json()
    setIsSubmitting(false)

    if (!response.ok) {
      alert(result.error || result.message || `Error: ${response.status}`)
      return
    }

    alert(result.message || 'Squat max updated successfully!')
    router.push('/dashboard')
  }

  return (
    <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
      <h1 className="text-2xl font-bold mb-4">Squat Week 6 Update</h1>
      <p className="mb-4">Enter your new squat max after 6 weeks and submit it to update your plan.</p>
      <form onSubmit={handleSubmit}>
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="squat_max">
          New Squat Max
        </label>
        <input
          id="squat_max"
          name="squat_max"
          type="number"
          value={squatMax}
          onChange={(e) => setSquatMax(e.target.value)}
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          placeholder="Enter new squat max"
          min="45"
        />
        <div className="mt-4 flex gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full"
          >
            {isSubmitting ? 'Submitting...' : 'Update Squat Max'}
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
