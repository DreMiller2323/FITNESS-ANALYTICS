import { z } from 'zod'

export const benchschema = z.object({
  bench_max: z.coerce.number()
    .int('Bench max must be a whole number')
    .min(45, 'Bench max must be at least 45 lbs')
    .max(1000, 'Bench max too high'),

  body_weight: z.coerce.number()
    .int('Body weight must be a whole number')
    .min(50, 'Body weight must be at least 50 lbs')
    .max(500, 'Body weight too high'),
})

export const squatschema = z.object({
 squat_max: z.coerce.number()
    .int('Squat max must be a whole number')
    .min(45, 'Squat max must be at least 45 lbs')
    .max(1000, 'Squat max too high'),

})
export const deadschema = z.object({
  dead_max: z.coerce.number()
    .int('Deadlift max must be a whole number')
    .min(45, 'Deadlift max must be at least 45 lbs')
    .max(1000, 'Deadlift max too high'),
})