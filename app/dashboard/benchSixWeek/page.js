'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'

export default function BenchSixWeek() {
  const router = useRouter()
  const { data: session, status } = useSession()
  const [benchMax, setBenchMax] = useState('')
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

    const response = await fetch('/api/bench', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ bench_max: Number(benchMax) })
    })

    const result = await response.json()
    setIsSubmitting(false)

    if (!response.ok) {
      alert(result.error || result.message || `Error: ${response.status}`)
      return
    }

    alert(result.message || 'Bench max updated successfully!')
    router.push('/dashboard')
  }

  return (
    <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
      <h1 className="text-2xl font-bold mb-4">Bench Week 6 Update</h1>
      <p className="mb-4">Enter your new bench max after 6 weeks and submit it to update your plan.</p>
      <form onSubmit={handleSubmit}>
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="bench_max">
          New Bench Max
        </label>
        <input
          id="bench_max"
          name="bench_max"
          type="number"
          value={benchMax}
          onChange={(e) => setBenchMax(e.target.value)}
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          placeholder="Enter new bench max"
          min="45"
        />
        <div className="mt-4 flex gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full"
          >
            {isSubmitting ? 'Submitting...' : 'Update Bench Max'}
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
