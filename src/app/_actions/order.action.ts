"use server"

import { shippingAddressType } from "@/types/order.type";
import getMytoken from "@/utils/getMytoken";




export async function cashOrder( id:string ,shippingAddress :shippingAddressType){
    const token = await getMytoken()

   const res= await fetch(`https://ecommerce.routemisr.com/api/v2/orders/${id}`,{
    headers:{
        token:token as string,
        "Content-Type" : "application/json"
    },
method:"POST",
body:JSON.stringify(shippingAddress)

   })

const finalRes = await res.json()

return finalRes

}


export async function visaOrder( id:string ,shippingAddress :shippingAddressType){
    const token = await getMytoken()

   const res= await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${id}?url=${process.env.NEXTAUTH_URL}`,{
    headers:{
        token:token as string,
        "Content-Type" : "application/json"
    },
method:"POST",
body:JSON.stringify(shippingAddress)

   })

const finalRes = await res.json()

return finalRes

}