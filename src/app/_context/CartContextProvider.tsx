"use client"

import React, { createContext, ReactNode, useEffect, useState } from 'react'
import { getuserCart } from '../_actions/cart.action'
import { cartProductType, cartResType } from '@/types/cart.type'


interface CartContextType {
  numofcartItems: number;
  
}


export const cardcontext = createContext({})


export default function CartContextProvider({ children ,userCart }: { children: ReactNode ,userCart :cartResType }) {




const [cartId,setcartId] = useState(userCart?.cartId)
  const [numofcartItems, setnumofcartItems] = useState(userCart?.numOfCartItems)


  const[totalPrice,settotalPrice] = useState(userCart?.data?.totalCartPrice)
  const[cartProducts,setcartProducts] = useState <cartProductType []>(userCart?.data?.products)



  return (
    <cardcontext.Provider value={{cartId ,setcartId, numofcartItems, setnumofcartItems ,totalPrice,settotalPrice ,cartProducts,setcartProducts }}>
      {children}

    </cardcontext.Provider>
  )
}
