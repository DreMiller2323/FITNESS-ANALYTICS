import { signIn } from '../lib/auth';
import Image from "next/image";
import { redirect } from 'next/navigation'

export default async function SignInForm() {
  // Server Action for the form
  async function handleLogin(formData) {
    'use server';
    try {
      const email = formData.get('email');
      const password = formData.get('password');
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false // we handle redirect manually
      });

      if (result?.ok) {

      } else {
        console.log('error')
      }
    } catch (error) {
      console.log(error)
    }
    redirect('/dashboard')

  }

  return (
    <main className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4" >
      <div className='awesome-photo'>
        <article className="">  <h1>"Stay Hungry. Stay Foolish." and to do work they love" -Steve Jobs</h1></article>
      </div>
      <form action={handleLogin}>
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">Email:</label>
        <input
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="username"
          type="text"
          placeholder="Email"
          name="email"
        /><br />
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">Password:</label>
        <input
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          type="text"
          placeholder="Password"
          name="password"
        /><br />
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full">
 Login
</button> 
      </form>
    </main>
  );
}