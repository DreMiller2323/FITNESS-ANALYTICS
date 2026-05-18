'use client'
import { redirect } from 'next/navigation'

// import { useRouter } from "next/navigation"
export default function Signup() {
  //  const router = useRouter()


  const handleSubmit = async (e) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name");
     const body_weight = formData.get("body_weight");

    const email = formData.get("email");
    const password = formData.get("password");
    for (let [key, value] of formData.entries()) {
      console.log(`${key}: ${value}`);
    }
    try {
      'use server'
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          password,
          body_weight
        }),
      });

      if (!res.ok) {
console.log("API call failed", res.status);
return;
      }
redirect('/login')
} catch (error) {
      console.log(error.message)
    }
    redirect('/login')
  }

  return (
    <main className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
      <form className="form" onSubmit={handleSubmit}>
        <label className = "block text-gray-700 text-sm font-bold mb-2" htmlFor="name">Name:</label>
        <input
      className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="username" type="text"
          placeholder="Name"
          name="name"
        /><br />
        <label className = "block text-gray-700 text-sm font-bold mb-2" htmlFor="email">Email:</label>
        <input
       className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="username" 
       type="text"
        placeholder="Email"
          name="email"
        /><br />
        <label className = "block text-gray-700 text-sm font-bold mb-2" htmlFor="password">Password:</label>
        <input
         className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          type="text"
          placeholder="Password"
          name="password"
        /><br />
          <label className = "block text-gray-700 text-sm font-bold mb-2" htmlFor="body_weight">Body Weight:</label>
        <input
         className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          type="number"
          placeholder="Body Weight"
          name="body_weight"
        /><br />
        <div>
<button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full">
  Sign up
</button>        
</div>
      </form>

    </main>
  )
}