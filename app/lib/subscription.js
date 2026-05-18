// lib/subscription.js

import db from './db'

export async function hasActiveSubscription(userId) {
  const [rows] = await db.execute(
    `
    SELECT status, current_period_end
    FROM user_subscriptions
    WHERE user_id = ?
    ORDER BY created_at DESC
    LIMIT 1
    `,
    [userId]
  )

  if (!rows.length) {
    return false
  }

  const subscription = rows[0]

  return (
    subscription.status === 'active' &&
    subscription.current_period_end > Math.floor(Date.now() / 1000)
  )
}