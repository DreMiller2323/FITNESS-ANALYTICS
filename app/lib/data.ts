import { cacheLife } from 'next/cache'
import db from '../lib/db'
export async function getProducts() {
  'use cache'
  cacheLife('hours')
  return db.query('SELECT * FROM bench_press')
}