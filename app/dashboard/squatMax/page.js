'use client'

import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { squatschema } from '../../lib/schema'

export default function SquatMax() {

  const { data: session, status } = useSession()

  if (status === 'loading') {
    return <p>Loading...</p>
  }

  if (!session) {
    return <p>Access Denied</p>
  }

  const handleSubmit = async (e) => {

    try {

      e.preventDefault()

      const formData = new FormData(e.currentTarget)

      const squat_max = formData.get('squat_max')
      console.log(squat_max)
      // ZOD VALIDATION
      const data = squatschema.parse({
        squat_max
      })

      // FIRST REQUEST
      let res = await fetch('/api/squat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
  
      })

      let responseData = await res.json()

      // WARNING CONFIRMATION FLOW
      if (res.status === 409 && responseData.warning) {

        const confirmed = confirm(responseData.warning)

        // user clicked cancel
        if (!confirmed) {
          router.push('/dashboard')
          return
        }

        // resend request with confirmation
        res = await fetch('/api/squat', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            ...data,
            confirmed: true
          }),
        })

        responseData = await res.json()
      }

      // FINAL ERROR CHECK
      if (!res.ok) {

        alert(
          responseData.message ||
          responseData.error ||
          `Error: ${res.status}`
        )

        return
      }

      alert(responseData.message || 'Success!')

    } catch (error) {

      alert(error.message || 'An error occurred')
    }
  }

  return (
    <main className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">

      <form className="form" onSubmit={handleSubmit}>

        <label
          className="block text-gray-700 text-sm font-bold mb-2"
          htmlFor="squat_max"
        >
          Squat Max:
        </label>

        <input
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          id="squat_max"
          type="number"
          placeholder="Enter Squat Max"
          name="squat_max"
        />

        <br />

        <div>
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full">
            Submit
          </button>
        </div>

      </form>

    </main>
  )
}