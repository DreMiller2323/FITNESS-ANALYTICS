'use client'

import { RechartsDevtools } from '@recharts/devtools'
import {
  Tooltip,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis
} from 'recharts'

import useSWR from 'swr'

const fetcher = (url) =>
  fetch(url).then((r) => r.json())

export default function SquatAnalysis() {
  const { data, error, isLoading } = useSWR(
    '/api/squatAnalysis',
    fetcher
  )
  console.log(data)
  console.log(error)

  if (isLoading) return <div>Loading...</div>

  if (error) return <div>Error loading analytics</div>

  if (!data || data.length === 0) {
    return <div>Please see Fitness Intake page</div>
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid />

        <XAxis
          dataKey="created_at"
          tickFormatter={(value) =>
            new Date(value).toDateString()
            }
          name="Date"
        />

        <YAxis />

        <Tooltip
          position={{ x: 0, y: 0 }}
          allowEscapeViewBox={{ x: false, y: false }}
          contentStyle={{ position: 'absolute' }}
          labelFormatter={(value) =>
            new Date(value).toLocaleString()
          }
        />

        <Legend />

        <Line
          type="monotone"
          dataKey="squat_max"
          stroke="#8884d8"
          name = "One Rep Max"
        />

        <RechartsDevtools />
      </LineChart>
    </ResponsiveContainer>
  )
}