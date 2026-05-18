import {auth} from '../../lib/auth';
import db from '../../lib/db';


// Advanced Programs
export async function GET(request) {
  try {

    // using top down auth on every page
    const session = await auth();
 const allowed = await hasActiveSubscription(session.user.id)

  if (!allowed) {
    return new Response('Upgrade required', { status: 403 })
  }

    if (!session) {
      return new Response(
        JSON.stringify({ error: 'Not Authorized' }),
        { status: 401 }
      );
    }

    const user_id = session.user.id;
   

    const sql = `
      SELECT 
        week_one,
        week_two,
        week_three,
        week_four,
        week_five,
        week_six
      FROM bench_press
      where user_id = ?
   
    `;
 const [rows] = await db.execute(sql, [user_id]);
console.log(rows);

    return Response.json(rows);

  } catch (error) {
    console.log(error) 

    return new Response(
      JSON.stringify({ error: 'Internal Server Error' }),
      { status: 500 }
    );
  }
}

export async function POST(request) {
const allowed = await hasActiveSubscription(session.user.id)

  if (!allowed) {
    return new Response('Upgrade required', { status: 403 })
  }

const session = await auth()
const userId = session.user.id
if (!session) {
  return new Response(JSON.stringify({ error: 'Not Authorized' }), {
    status: 401
  })
}
const body = await request.json();
const {bench_max } = body;
  if (!bench_max) {
      return new Response(JSON.stringify({ error: 'Missing data field for bench and body weight' }), {
        status: 400,
      });
    }
 try {
 const bodyWeight = `SELECT body_weight FROM users where user_id = ?`
 const [rows] = await db.execute(bodyWeight,[userId]);
if(bodyWeight[0].body_weight < 200 && bench_max > 300) {
return new Response(JSON.stringify({ message: 'Bench data saved successfully', result, warning: 
  'Are you big enough for this weight bro/gal?' }), {
   status: 200,
    });
}

      const split1 = "Sets:5 Reps:5"
      const split2 = "Sets:5 Reps:5"
      const split3 = "Sets:5 Reps:5"
      const split4 = "Sets:5 Reps:5"
      const split5 = "Sets:3 Reps:3"     
      const phase1 = [0.65, 0.75, 0.80, 0.85, 0.75];
      const phase2 = [0.75, 0.80, 0.85, 0.85, 0.80];
      const phase3 = [0.85, 0.90, 0.75];
      const phase4 = [0.85, 0.90, 0.75];
      const phase5 = [0.70, 0.75, 0.85];
  
     //weight here specifies how much weight the user needs to lift on the bench press, the rest of the accessory movements will4 sets of 6-12 reps pyramids
     // the rest of the accessory movements will be 
      const weekOne = phase1.map(a => Math.round(a * bench_max))
      const weekTwo= phase2.map(a => Math.round(a * bench_max))
      const weekThree = phase3.map(a => Math.round(a * bench_max))
      const weekFour = phase4.map(a => Math.round(a * bench_max))
      const weekFive = phase5.map(a => Math.round(a *  bench_max))

      const week_one = [split1, ...weekOne].join('|')
      const week_two = [split2, ...weekTwo].join('|')
      const week_three = [split3, ...weekThree].join('|')
      const week_four = [split4, ...weekFour].join('|')
      const week_five = [split5, ...weekFive].join('|')
      const week_six = "Retest"


  const sql = 'INSERT INTO bench_press(user_id,bench_max,week_one, week_two, week_three, week_four,week_five,week_six) VALUES (?,?,?,?,?,?,?,?)'
  const [result] = await db.execute(sql, [userId, bench_max, week_one, week_two, week_three, week_four, week_five, week_six]);
    


return new Response(JSON.stringify({ message: 'Bench data saved successfully', result }), {
      status: 201,
    });
  } catch (error) {
    if(error.code === 'ER_DUP_ENTRY') {
      return new Response(JSON.stringify({ error: 'Duplicate entry please wait 6 weeks to update again' }), { status: 409 });

    }
  console.error('Error on backend', error);
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), { status: 500 });
  }
}

export async function PATCH(request) {
  const session = await auth()
  const userId = session.user.id

  if (!session) {
    return new Response(JSON.stringify({ error: 'Not Authorized' }), {
      status: 401
    })
  }
  const body = await request.json();
  const {bench_max } = body;
  if (!bench_max) {
      return new Response(JSON.stringify({ error: 'Missing data field for bench and body weight' }), {
        status: 400,
      });
    }
  try {
     const sqlSelect = 'SELECT created_at FROM bench_max where user_id = ?'
      const [rows] = await db.execute(sqlSelect, [userId]);
      const createdAt = new Date(rows[0].created_at);
      const now = new Date();
      const diffInWeeks = Math.floor((now - createdAt) / (1000 * 60 * 60 * 24 * 7));

      if (diffInWeeks < 6) {
        return new Response(JSON.stringify({ error: 'You can only update your bench max every 6 weeks' }), {
          status: 400,
        });
      }
    const sql = 'UPDATE bench_press SET bench_max = ? WHERE user_id = ?'
    const [result] = await db.execute(sql, [bench_max, userId]);
    return new Response(JSON.stringify({ message: 'Bench data updated successfully', result }), {
      status: 200,
    });
  } catch (error) {

}   
}

export async function DELETE(request) {
  const session = await auth()
  const userId = session.user.id        
  if (!session) {
    return new Response(JSON.stringify({ error: 'Not Authorized' }), {
      status: 401
    })
  }     
  try {
    const sql = 'DELETE FROM bench_press WHERE user_id = ?'
    const [result] = await db.execute(sql, [userId]);
    return new Response(JSON.stringify({ message: 'Bench data deleted successfully', result }), {
      status: 200,
    });
  }
  catch (error) {  
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), { status: 500 });
  }
}