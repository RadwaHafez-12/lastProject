"use client"

import React, { useContext } from 'react'
import { addToCart } from '../_actions/cart.action'
import { toast } from 'sonner'
import { cardcontext } from '../_context/CartContextProvider'

export default function Cartbtn({ productId }: { productId: string }) {
  const { setnumofcartItems ,setcartProducts ,settotalPrice  } = useContext(cardcontext) as any

  async function handleAddToCart() {

    const res = await addToCart(productId)
    console.log(res);


    if (res.status == "success") {
      toast.success(res.message, { position: "top-center" })
      setnumofcartItems(res.numOfCartItems)
      setcartProducts(res.data.products)
      settotalPrice(res.data.totalCartPrice)
    }

  }




  return (
    <>
      <button onClick={handleAddToCart} className="bg-[#15803D] hover:bg-[#166534] text-white w-8 h-8 rounded-full flex items-center justify-center me-4 cursor-pointer">
        +
      </button>

    </>
  )
}
