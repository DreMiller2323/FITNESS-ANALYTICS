'use client'
import useSWR from 'swr';
const fetcher = (url) => fetch(url).then((r) => r.json())
export default function DeadPlan() {
const { data, error, isLoading } = useSWR(
    '/api/dead',
    fetcher
  )
console.log(data)
console.log(error)
  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error: {error.message}</div>
  if(!data) return <div>Please see Fitness Intake page</div>
  return (
<div className='plan'>
  <div className='week_One'>
<h1>Deadlift Plan</h1>
{data.map((plan) => (

  <div key={plan.id}>{`Week1: ${plan.week_one} IBS`}</div>
))}
</div>
<div>
    {data.map((plan) => (
        <div key={plan.id}>Week2: {` ${plan.week_two} IBS`}</div> ))}
</div>
<div>
    {data.map((plan) => (
        <div key={plan.id}> Week3: {` ${plan.week_three} IBS`}</div>
 ))}
</div>
<div>
    {data.map((plan) => (
        <div key={plan.id}>Week4:{` ${plan.week_four} IBS`}</div>
                

      ))}
</div>
<div>
    {data.map((plan) => (
        <div key={plan.id}>Week5:{` ${plan.week_five} IBS`}</div>
                
  ))}
  </div>
  <div>
    {data.map((plan) => (
        <div key={plan.id}> Week6: {`${plan.week_six} IBS`}</div>
 ))}
 </div>
</div>
    

  )
}