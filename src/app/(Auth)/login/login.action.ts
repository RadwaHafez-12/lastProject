"use server"
import { cookies } from "next/headers";
import { logindatatype } from "./login.schema";


export async function loginAction(values :logindatatype){
    
      const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signin", {
          body: JSON.stringify(values),
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          }
    
        })
        const final = await res.json()
        console.log(final);

        
       const Mycookies= await cookies()
       Mycookies.set("token" ,final.token ,{
        httpOnly:true,
        sameSite:"strict",
       })

        return res.ok
}