import * as z from 'zod'



export const formLoginSchema = z.object({
  email: z.email("Enter valid email"),
  password: z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/, "Minimum eight characters, at least one upper case English letter, one lower case English letter, one number and one special character"),



})


export type logindatatype =z.infer<typeof formLoginSchema>