'use server'
import Plan from '../benchPlan/page'
import {auth} from '../../lib/auth';
import {Suspense} from 'react';
import SquatPlan from '../squatPlan/page';
import { redirect } from 'next/navigation'
import DeadPlan from '../deadPlan/page'
export default async  function Page() {
    const session =  await auth()
 if (!session) return <div>Not authenticated</div>
    return (
    <main className='plan'>
   <div>
</div>
<div>
<Plan/>
</div>
<div>
<SquatPlan/>
</div>
<div>
 <DeadPlan/>
  </div>
</main>
 
    );
}