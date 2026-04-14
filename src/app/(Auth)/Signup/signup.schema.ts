import * as z from 'zod'



export const formSchema = z.object({
  name: z.string("Enter your name"),
  email: z.email("Enter valid email"),
  password: z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/, "Minimum eight characters, at least one upper case English letter, one lower case English letter, one number and one special character"),
  rePassword: z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/, "Minimum eight characters, at least one upper case English letter, one lower case English letter, one number and one special character"),
  phone: z.string("Enter your phone Number").regex(/^(\+201|00201|01)[0-2,5]{1}[0-9]{8}$/,"invalid phone number"
)

}).refine(function(params){
  return params.password ===params.rePassword
} ,{
  error:"password and repassword not matched",
  path:["rePassword"]
})

export type signupdatatype =z.infer<typeof formSchema>