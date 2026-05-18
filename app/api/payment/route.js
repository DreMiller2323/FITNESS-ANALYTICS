import { auth } from '../../lib/auth'
import db from '../../lib/db'
import Stripe from 'stripe'

const stripeSecret = process.env.STRIPE_SECRET_KEY
const stripePriceId = process.env.STRIPE_PRICE_ID
const stripe = stripeSecret ? new Stripe(stripeSecret, { apiVersion: '2023-11-15' }) : null
const ADMIN_EMAILS = (process.env.ADMIN_EMAILS || '').split(',').map((email) => email.trim().toLowerCase()).filter(Boolean)

async function ensureSubscriptionsTable() {
  await db.execute(`
    CREATE TABLE IF NOT EXISTS user_subscriptions (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      stripe_customer_id VARCHAR(255),
      stripe_subscription_id VARCHAR(255),
      plan VARCHAR(255),
      status VARCHAR(100),
      current_period_end BIGINT,
      amount_cents INT,
      currency VARCHAR(10),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      INDEX (user_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `)
}

export async function GET(request) {
  const session = await auth()
  if (!session) {
    return new Response(JSON.stringify({ error: 'Not authorized' }), { status: 401 })
  }

  const userId = session.user.id

  await ensureSubscriptionsTable()

  const [rows] = await db.execute(
    'SELECT * FROM user_subscriptions WHERE user_id = ? ORDER BY created_at DESC LIMIT 1',
    [userId]
  )

  return new Response(JSON.stringify({ subscription: rows[0] || null }), { status: 200 })
}

export async function POST(request) {
  if (!stripe) {
    return new Response(JSON.stringify({ error: 'Stripe is not configured. Set STRIPE_SECRET_KEY in .env.local.' }), { status: 500 })
  }

  if (!stripePriceId) {
    return new Response(JSON.stringify({ error: 'Stripe price is not configured. Set STRIPE_PRICE_ID in .env.local.' }), { status: 500 })
  }

  const session = await auth()
  if (!session) {
    return new Response(JSON.stringify({ error: 'Not authorized' }), { status: 401 })
  }

  const userId = session.user.id
  const body = await request.json()
  const { payment_method_id } = body

  if (!payment_method_id) {
    return new Response(JSON.stringify({ error: 'Missing payment_method_id' }), { status: 400 })
  }

  await ensureSubscriptionsTable()

  const [userRows] = await db.execute('SELECT email, name FROM users WHERE user_id = ?', [userId])
  const user = userRows[0]
  if (!user) {
    return new Response(JSON.stringify({ error: 'User not found' }), { status: 404 })
  }

  let stripeCustomerId = null
  const [existing] = await db.execute(
    'SELECT stripe_customer_id FROM user_subscriptions WHERE user_id = ? ORDER BY created_at DESC LIMIT 1',
    [userId]
  )
  if (existing.length > 0) {
    stripeCustomerId = existing[0].stripe_customer_id
  }

  if (!stripeCustomerId) {
    const customer = await stripe.customers.create({
      email: user.email,
      name: user.name || undefined,
      metadata: { user_id: String(userId) }
    })
    stripeCustomerId = customer.id
  }

  try {
    await stripe.paymentMethods.attach(payment_method_id, { customer: stripeCustomerId })
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message || 'Payment method attach failed' }), { status: 400 })
  }

  await stripe.customers.update(stripeCustomerId, {
    invoice_settings: { default_payment_method: payment_method_id }
  })

  let subscription
  try {
    subscription = await stripe.subscriptions.create({
      customer: stripeCustomerId,
      items: [{ price: stripePriceId }],
      default_payment_method: payment_method_id,
      expand: ['latest_invoice.payment_intent'],
      payment_behavior: 'error_if_incomplete'
    })
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message || 'Subscription creation failed' }), { status: 400 })
  }

  const invoice = subscription.latest_invoice
  const amount = subscription.items.data[0]?.price?.unit_amount || 999
  const currency = subscription.items.data[0]?.price?.currency || 'usd'

  await db.execute(
    `INSERT INTO user_subscriptions (user_id, stripe_customer_id, stripe_subscription_id, plan, status, current_period_end, amount_cents, currency)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      userId,
      stripeCustomerId,
      subscription.id,
      subscription.items.data[0]?.price?.nickname || 'Monthly Subscription',
      subscription.status,
      subscription.current_period_end,
      amount,
      currency
    ]
  )

  return new Response(JSON.stringify({
    message: 'Subscription created successfully',
    subscription_id: subscription.id,
    status: subscription.status,
    payment_intent: invoice?.payment_intent || null
  }), { status: 201 })
}
