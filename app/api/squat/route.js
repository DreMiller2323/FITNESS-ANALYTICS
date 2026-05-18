import {auth} from '../../lib/auth';
import db from '../../lib/db';

// Advanced Programs
export async function GET(request) {
  try {

    // using top down auth on every page
    const session = await auth();

    if (!session) {
      return new Response(
        JSON.stringify({ error: 'Not Authorized' }),
        { status: 401 }
      );
    }

    const user_id = session.user.id;

    // finding user data from the sql database we will send to the front end code---
    const sql = `
      SELECT 
        week_one,
        week_two,
        week_three,
        week_four,
        week_five,
        week_six
      FROM bar_squat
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

  const session = await auth()

  if (!session) {
    return new Response(
      JSON.stringify({ error: 'Not Authorized' }),
      {
        status: 401
      }
    )
  }

  const userId = session.user.id

  try {
//confirm request.body has squat_max and confirmed fields
    const body = await request.json()

    const { squat_max, confirmed } = body

    if (!squat_max) {
      return new Response(
        JSON.stringify({
          error: 'Missing squat max'
        }),
        {
          status: 400,
        }
      )
    }

    // GET BODYWEIGHT FROM BENCH TABLE
    const bodyWeightSql = `SELECT body_weight FROM users WHERE user_id = ? `
    const [bodyWeightRows] = await db.execute(
      bodyWeightSql, [userId]
    )
//checking if users body weight exist 
    const body_weight =
      bodyWeightRows.length > 0
        ? bodyWeightRows[0].body_weight
        : null

    // REQUIRE BODYWEIGHT TO EXIST
    if (!body_weight) {
      return new Response(
        JSON.stringify({
          error:
            'You have not entered your body weight. Please enter your body weight before creating a squat program.'
        }),
        {
          status: 400
        }
      )
    }

    // WARNING CONFIRMATION
    if (
      squat_max - body_weight >= 100 &&
      !confirmed
    ) {
      return new Response(
        JSON.stringify({
          warning:
            'Your squat max is more than 100 lbs above your body weight. Are you sure this is correct?'
        }),
        {
          status: 409
        }
      )
    }

    const split1 = "Sets:5 Reps:5"
    const split2 = "Sets:5 Reps:5"
    const split3 = "Sets:5 Reps:5"
    const split4 = "Sets:5 Reps:5"
    const split5 = "Sets:3 Reps:3"

    const phase1 = [0.65, 0.75, 0.80, 0.85, 0.75]
    const phase2 = [0.75, 0.80, 0.85, 0.85, 0.80]
    const phase3 = [0.85, 0.90, 0.75]
    const phase4 = [0.85, 0.90, 0.75]
    const phase5 = [0.70, 0.75, 0.85]

    const weekOne = phase1.map(a =>
      Math.round(a * squat_max)
    )

    const weekTwo = phase2.map(a =>
      Math.round(a * squat_max)
    )

    const weekThree = phase3.map(a =>
      Math.round(a * squat_max)
    )

    const weekFour = phase4.map(a =>
      Math.round(a * squat_max)
    )

    const weekFive = phase5.map(a =>
      Math.round(a * squat_max)
    )

    const week_one = [split1, ...weekOne].join('|')
    const week_two = [split2, ...weekTwo].join('|')
    const week_three = [split3, ...weekThree].join('|')
    const week_four = [split4, ...weekFour].join('|')
    const week_five = [split5, ...weekFive].join('|')

    const week_six = "Retest"

    const sql = `
      INSERT INTO bar_squat
      (
        user_id,
        squat_max,
        week_one,
        week_two,
        week_three,
        week_four,
        week_five,
        week_six
      )
      VALUES (?,?,?,?,?,?,?,?)
    `

    const [result] = await db.execute(sql, [
      userId,
      squat_max,
      week_one,
      week_two,
      week_three,
      week_four,
      week_five,
      week_six
    ])

    console.log(result)

    return new Response(
      JSON.stringify({
        message: 'Squat program created',
        result
      }),
      {
        status: 201,
      }
    )

} catch (error) {
if(error.code === 'ER_DUP_ENTRY') {
 return new Response(JSON.stringify({ error: 'Duplicate entry please wait 6 weeks to update again' }), { status: 409 });
 }
    return new Response(
      JSON.stringify({
        error: 'Internal Server Error'
      }),
      {
        status: 500
      }
    )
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
  const {squat_max } = body;
  if (!squat_max) {
      return new Response(JSON.stringify({ error: 'Missing data field for squat and body weight' }), {
        status: 400,
      });
    }
  try {
     const sqlSelect = 'SELECT created_at FROM squat_max where user_id = ?'
      const [rows] = await db.execute(sqlSelect, [userId]);
      const createdAt = new Date(rows[0].created_at);
      const now = new Date();
      const diffInWeeks = Math.floor((now - createdAt) / (1000 * 60 * 60 * 24 * 7));

      if (diffInWeeks < 6) {
        return new Response(JSON.stringify({ error: 'You can only update your squat max every 6 weeks' }), {
          status: 400,
        });
      }
    const sql = 'UPDATE squat_max SET squat_max = ? WHERE user_id = ?'
    const [result] = await db.execute(sql, [squat_max, userId]);
    return new Response(JSON.stringify({ message: 'Squat data updated successfully', result }), {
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
    const sql = 'DELETE squat_max FROM bar_squat WHERE user_id = ?'
    const [result] = await db.execute(sql, [userId]);
    return new Response(JSON.stringify({ message: 'Squat data deleted successfully', result }), {
      status: 200,
    });
  }
  catch (error) {  
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), { status: 500 });
  }
}