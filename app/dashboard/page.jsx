
import { auth } from '../lib/auth';
import db from '../lib/db'
export default async function dashboard() {
  const session = await auth()
  if (!session) return <div>Not authenticated</div>
  const handleSubmit = async (formData) => {
    'use server'
    try {
      const fitness_level = formData.get("fitness_level");
      const exercise_name = formData.get("exercise_name");
      const body_weight = formData.get("body_weight");
      const weight = formData.get("weight");
      const reps = formData.get("reps");
      const goal = formData.get('goal');

      const dataObject = {
        fitness_level: fitness_level,
        exercise_name: exercise_name,
        weight: Number(weight),
        reps: Number(reps),
        goal: Number(goal)
      }
      console.log(dataObject);
      //mapping each element 

      const one_rep_max = Math.round(weight * (1 + reps / 30));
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


      // using the map method we will take the one rep max and multiply it by the percent as a decimal. 
      //Math.round function is used to round to the nearest decimal place
      // we will take feedback from powerlifters to adjust as some coaches might prefer kg vs pounds//
      //The reason for 3 percantages as the lifter will train 3x per week. The powerlifter can pick any three days of the week to train at these numbers, 
      const weekOne = phase1.map(a => Math.round(a * one_rep_max))
      const weekTwo = phase2.map(a => Math.round(a * one_rep_max))
      const weekThree = phase3.map(a => Math.round(a * one_rep_max))
      const weekFour = phase4.map(a => Math.round(a * one_rep_max))
      const weekFive = phase5.map(a => Math.round(a * one_rep_max))
      //using the fundamentals of javascript using ... spread operator to get all elements of the weeks and putting split1 and weekone in an an array wwith | for neatness when retreived on front end
      const week_one = [split1, ...weekOne].join('|')
      const week_two = [split2, ...weekTwo].join('|')
      const week_three = [split3, ...weekThree].join('|')
      const week_four = [split4, ...weekFour].join('|')
      const week_five = [split5, ...weekFive].join('|')
      const week_six = 'Test 1 rep max and resubmit calculator'
      const created_at = new Date()

      // changing the arrays into strings and then into numbers so my sql database can take in plans as VAR CHAR STRINGS 
      const userId = session.user.id
      const sql = 'INSERT INTO client_details(user_id,exercise_name,week_one, week_two, week_three, week_four,week_five,week_six,one_rep_max,fitness_level,body_weight, created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)';
      const [result] = await db.execute(sql, [userId, exercise_name, week_one, week_two, week_three, week_four, week_five, week_six, one_rep_max, fitness_level, body_weight, created_at]);
      if (!result) {
        console.log('error getting into db ');
        return;
      }
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <main className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">

      <form className="fitness-intake" prefetch='true' action={handleSubmit}>

        <div>

          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">Exercise Name:</label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"

            type="text"
            placeholder="Enter your weakest lift"
            name="exercise_name"
          /><br />
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">Fitness Level:</label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            type="text"
            placeholder="Fitness Level"
            name="fitness_level"
          /><br />
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="weight">Weight:</label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
             type="number"
            placeholder="Weight Lifted"
            name="weight"
          /><br />
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="reps">Reps:</label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          type="reps"
            placeholder="Reps"
            name="reps"
          /><br />
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="reps">Goal:</label>
          <input
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"

            type="number"
            placeholder="Enter Goal Weight"
            name="goal"
          /><br />
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="body_weight">Bodyweight:</label>
          <input
           className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"

            type="number"
            placeholder="Your bodyweight in IBS"
            name="body_weight"
          /><br />
           <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full">
           Get plan
          </button>
        </div>
      </form>

    </main>
  )
}

//     'use server';
// try{
//     const email = formData.get('email');
//     const password = formData.get('password');
//     const result = await signIn('credentials', {
//       email,
//       password,
//       redirect: false, // we handle redirect manually
//     });