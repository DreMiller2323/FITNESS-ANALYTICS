'use client'
import {useSession} from 'next-auth/react'
export default  function BenchMax() {

 const { data: session, status } = useSession()

  if (status === "loading") return <p>Loading...</p>
  if (!session) return <p>Access Denied</p>

const handleSubmit = async (e) => {
   try {
    e.preventDefault()
    const formData = new FormData(e.currentTarget);
    const bench_max = formData.get("bench_max");
    const res = await fetch("/api/bench", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bench_max: Number(bench_max) }),
    });


      const responseData = await res.json();

      if (!res.ok) {
        alert(responseData.message || responseData.error || `Error: ${res.status}`);
        return;
      }
if(responseData.warning) {
  prompt(responseData.warning)
   }
} catch (error) {
   if(error.message === "Failed to fetch") {
    alert("Network error: Unable to connect to the server. Please check your internet connection and try again.")
   }
   }
  }

  return (
    <main className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
    
      <form className="form" onSubmit={handleSubmit}>
        <label className = "block text-gray-700 text-sm font-bold mb-2" htmlFor="bench_max">Bench Max:</label>
        <input
      className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" 
         id="bench_max" type="text"
          placeholder="Enter Bench Press Max"
          name="bench_max"
        /><br />
        <div>
<button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full">
 Submit
</button>        
</div>
      </form>

    </main>
  )
}
