
import { Suspense } from "react";
import {auth} from '../lib/auth'
import BenchMax from "./benchMax/page";
import SquatMax  from './squatMax/page';
import DeadMax from './deadMax/page'
export default async function Page() {
 const session =  await auth()
 if (!session) return <div>Not authenticated</div>
  return (
<main>
  <div>
<BenchMax/>
</div>
<div>
<SquatMax/>
</div>
<div>
<DeadMax/>
</div>
</main>
  );
}

