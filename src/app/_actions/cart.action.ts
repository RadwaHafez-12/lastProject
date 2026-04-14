"use server"

import { cartResType } from "@/types/cart.type";
import getMytoken from "@/utils/getMytoken";

export async function addToCart(id: string) :Promise<cartResType> {

    const token = await getMytoken()


    const res = await fetch("https://ecommerce.routemisr.com/api/v2/cart", {
        method: "POST",
        body: JSON.stringify({ productId: id }),

        headers: {
            "Content-Type": "application/json",

            token:token as string

        }

    })


    const finalRes =await res.json()

    


    return finalRes


}



export async function getuserCart() :Promise<cartResType> {

const token = await getMytoken()

  const res =  await fetch("https://ecommerce.routemisr.com/api/v2/cart" ,{
    headers:{
        token:token as string
    }
  })

  const Finalres =await  res.json()
  
  return Finalres


}


export async function deleteItemFromCart(productId:string) :Promise<cartResType> {

const token = await getMytoken()

  const res =  await fetch(`https://ecommerce.routemisr.com/api/v2/cart/${productId}` ,{
    headers:{
        token:token as string
        
    },

    method:"DELETE"
  })

  const Finalres =await  res.json()
  
  return Finalres


}


export async function UpdateProductCart(id: string ,count :number) :Promise<cartResType> {

    const token = await getMytoken()


    const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart/${id}`, {
        method: "PUT",
        body: JSON.stringify({ count }),

        headers: {
            "Content-Type": "application/json",

            token:token as string

        }

    })


    const finalRes =await res.json()




    return finalRes


}