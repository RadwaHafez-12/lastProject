import { productType } from '@/types/product.type'
import Link from 'next/link'
import React from 'react'
import { FaEye, FaRegHeart, FaStar } from 'react-icons/fa6'
import Cartbtn from '../Cartbtn'

interface ProductCardtype {
  product: productType
}

export default function ProductCard({ product }: ProductCardtype) {


  return (
    <>
      <div className=" p-3 border rounded-xl mt-3 relative">

        {/* icons */}
        <div className="absolute top-5 right-2 ">

          <div className="bg-white shadow-2xl h-8 w-8 border  rounded-full flex items-center justify-center mb-1 cursor-pointer"><FaRegHeart /></div>
          <Link href={`/product/${product._id}`} className="bg-white shadow-2xl h-8 w-8 border  rounded-full flex items-center justify-center cursor-pointer"><FaEye /></Link>


        </div>

        <img src={product.imageCover} alt={product.title} />
        <p className="text-gray-500 text-sm mt-3">{product.category.name}</p>
        <h3 className="text-xl text-black/70">{product.title.split(" ", 2).join(" ")}</h3>


        <div className="flex items-center gap-2 mt-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, index) => (
              <FaStar
                key={index}
                className={index < Math.floor(product.ratingsAverage) ? "text-[#FDC700]" : "text-gray-300"}
              />
            ))}
          </div>
          <span>{product.ratingsAverage}</span>
        </div>


        <div className="flex items-center justify-between mt-4">
          <div className="font-bold">
            {product.priceAfterDiscount ? (
              <div className="flex items-center gap-2">
                <span className="text-[#16A34A] text-lg">
                  {product.priceAfterDiscount} EGP
                </span>
                <span className="text-gray-500 line-through text-sm font-normal">
                  {product.price} EGP
                </span>
              </div>
            ) : (
              <span className="text-gray-900 text-lg">{product.price} EGP</span>
            )}


          </div>
          <Cartbtn productId={product._id} />


        </div>

      </div>

    </>
  )
}
