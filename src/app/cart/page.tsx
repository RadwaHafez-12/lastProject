"use client"
import React, { useContext } from 'react';
import {  Trash2, User, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { cardcontext } from '../_context/CartContextProvider';
import { cartProductType } from '@/types/cart.type';
import { deleteItemFromCart, UpdateProductCart } from '../_actions/cart.action';
import { toast } from 'sonner';



export default function Cart() {


  const { numofcartItems, cartProducts, totalPrice, setnumofcartItems, settotalPrice, setcartProducts } = useContext(cardcontext) as any

  async function handelRemoveItem(id: string) {
    const res = await deleteItemFromCart(id)

    setnumofcartItems(res.numOfCartItems)
    setcartProducts(res.data.products)
    settotalPrice(res.data.totalCartPrice)




  }

  async function handelUpdate(id: string, count: number) {

    const res = await UpdateProductCart(id, count)

    if (res.status == "success") {
      setnumofcartItems(res.numOfCartItems)
      setcartProducts(res.data.products)
      settotalPrice(res.data.totalCartPrice)
    } else {
      toast.error("error")
    }


    console.log(res);


  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">

        <div className="flex items-center gap-4 mb-8">
          <Link href="/" className="p-2 bg-white rounded-full shadow-sm hover:bg-gray-50 transition-colors">
            <ChevronLeft size={20} className="text-gray-600" />
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Shopping Cart</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* ITEMS */}
          <div className="lg:col-span-2 space-y-4">
            {cartProducts?.map((item: cartProductType) => (
              <div
                key={item.product._id}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-5 flex gap-4 sm:gap-6"
              >

                {/* IMAGE */}
                <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl bg-gray-50 p-3 border overflow-hidden">
                  <img
                    src={item.product.imageCover}
                    alt={item.product.title}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* INFO */}
                <div className="flex-1 flex flex-col">

                  <h3 className="font-semibold text-gray-900">
                    {item.product.title}
                  </h3>

                  <span className="text-sm text-emerald-600">
                    {item.product.category.name}
                  </span>

                  {/* PRICE */}
                  <div className="mt-2">
                    <span className="text-emerald-600 font-bold text-lg">
                      {item.price} $
                    </span>
                  </div>

                  {/* CONTROLS */}
                  <div className="mt-auto flex justify-between items-center">

                    {/* decrement */}
                    <div className="flex items-center gap-3">
                      <button onClick={() => handelUpdate(item.product._id, item.count - 1)} className="w-8 h-8 bg-gray-200 rounded cursor-pointer">-</button>

                      {/* count */}
                      <span className="font-bold">
                        {item.count}
                      </span>

                      {/* increment */}
                      <button onClick={() => handelUpdate(item.product._id, item.count + 1)} className="w-8 h-8 bg-emerald-600 text-white rounded cursor-pointer">+</button>
                    </div>

                    {/* TOTAL */}
                    <div className="text-right">
                      <p className="text-xs text-gray-400">Total</p>
                      <p className="font-bold text-gray-900">
                        {(Number(item.count) || 0) * (Number(item.price) || 0)} $
                      </p>
                    </div>

                    {/* remove */}
                    <button onClick={() => handelRemoveItem(item.product._id)} className="text-red-500">
                      <Trash2 size={18} className='cursor-pointer' />
                    </button>

                  </div>

                </div>
              </div>
            ))}
          </div>

          {/* SUMMARY */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border p-5 sticky top-8">

              <h2 className="text-lg font-bold mb-4">Order Summary</h2>

              <div className="flex justify-between mb-2">
                <span>Items</span>
                <span>{numofcartItems}</span>
              </div>

              <div className="flex justify-between mb-4">
                <span>Total</span>
                <span className="font-bold">{totalPrice} EGP</span>
              </div>

              <Link href='/order'>
              <button  className="cursor-pointer w-full bg-emerald-600 text-white py-3 rounded-xl font-bold">
                Checkout
              </button>
              </Link>

            </div>
          </div>

        </div>

      </div>
    </div>
  )
}





