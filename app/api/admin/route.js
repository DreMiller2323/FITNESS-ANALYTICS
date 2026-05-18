import { auth } from '../../lib/auth'
import db from '../../lib/db'

const ADMIN_EMAILS = (process.env.ADMIN_EMAILS || '').split(',').map((email) => email.trim().toLowerCase()).filter(Boolean)

export async function GET(request) {
  const session = await auth()
  if (!session) {
    return new Response(JSON.stringify({ error: 'Not authorized' }), { status: 401 })
  }

  const email = session.user?.email?.toLowerCase()
  if (!email || !ADMIN_EMAILS.includes(email)) {
    return new Response(JSON.stringify({ error: 'Admin access denied' }), { status: 403 })
  }

  const [users] = await db.execute('SELECT user_id, name, email, body_weight FROM users ORDER BY user_id DESC')
  const [subscriptions] = await db.execute('SELECT * FROM user_subscriptions ORDER BY created_at DESC')

  return new Response(JSON.stringify({ users, subscriptions }), { status: 200 })
}
