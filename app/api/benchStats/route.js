import db from '../../lib/db'
import { auth } from '../../lib/auth'

export async function GET(request) {
   const allowed = await hasActiveSubscription(session.user.id)

  if (!allowed) {
    return new Response('Upgrade required', { status: 403 })
  }

  try {
    const session = await auth()

    if (!session?.user?.id) {
      return new Response(
        JSON.stringify({ error: 'Not Authorized' }),
        { status: 401 }
      )
    }

    const user_id = session.user.id

    const sql = `
      SELECT bench_max,created_at FROM bench_press WHERE user_id= ?
    `
     const [rows] = await db.execute(sql, [user_id])

    return Response.json(rows)
  } catch (error) {
    console.error('Error fetching data:', error)

    return new Response(
      JSON.stringify({ error: 'Internal Server Error' }),
      { status: 500 }
    )
  }
}