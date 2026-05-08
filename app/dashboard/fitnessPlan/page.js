'use server'
import Plan from '../fitness/page'
import {auth} from '../../lib/auth';
import {Suspense} from 'react'
import Analytics from '../analytics/page';
import Image from "next/image";
// import Analytics from '../fitnessInfo/page'
import { redirect } from 'next/navigation'

export default async  function Page() {
    const session =  await auth()
 if (!session) return <div>Not authenticated</div>
    return (
    <main className='plan'>
   <div>
    
 <Analytics/>
     </div>
        <div>
        <Plan/>
</div>
<div>
</div>
      
</main>
 
    );
}