

import { getProductId } from '@/service/product';
import React from 'react';
type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductPage( {params }:PageProps ) {

  const { id } = await params;
  const product = await getProductId(id);

  if (!product) {
    return <div className="h-screen flex items-center justify-center text-2xl font-bold">Product not found</div>;
  }

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          
          <div id="product-images" className="lg:w-1/3">
            <div className="bg-white rounded-xl shadow-sm p-4 sticky top-4">
              <div className="image-gallery">
                <img 
                  src={product.imageCover} 
                  alt={product.title} 
                  className="w-full rounded-lg mb-4 object-contain h-100"
                />
                
                <div className="flex gap-2 overflow-x-auto">
                  {product.images?.map((img, index) => (
                    <img 
                      key={index}
                      src={img} 
                      className="w-20 h-20 object-cover rounded-md border hover:border-green-500 cursor-pointer" 
                      alt="thumbnail"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div id="product-info" className="lg:w-2/3">
            <div className="bg-white rounded-xl shadow-sm p-6">
              
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-green-50 text-green-700 text-xs px-3 py-1.5 rounded-full font-bold">
                  {product.category?.name}
                </span>
                <span className="bg-gray-100 text-gray-700 text-xs px-3 py-1.5 rounded-full font-medium">
                  {product.brand?.name}
                </span>
              </div>

              <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">{product.title}</h1>
              <div className="flex items-center gap-3 mb-4 text-yellow-400">
                 <span>⭐ {product.ratingsAverage}</span>
                 <span className="text-sm text-gray-500 font-normal">({product.ratingsAverage} reviews)</span>
              </div>

              <div className="flex items-center flex-wrap gap-3 mb-6">
                <span className="text-3xl font-bold text-green-600">{product.price} EGP</span>
              </div>

              

              <div className="border-t border-gray-100 pt-5 mb-6">
                <p className="text-gray-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border-2 border-gray-200 rounded-lg overflow-hidden">
                    <button className="px-4 py-2 hover:bg-gray-100">-</button>
                    <button className="px-4 py-2 hover:bg-gray-100">+</button>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <button className="cursor-pointer flex-1 bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700 transition shadow-lg">
                  Add to Cart
                </button>
                <button className="cursor-pointer flex-1 bg-gray-900 text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition">
                 Buy Now
                </button>
              </div>

              <div className="border-t border-gray-100 pt-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                  <div className="p-3">
                    <h4 className="font-bold text-sm">Free Delivery</h4>
                    <p className="text-xs text-gray-500">For orders over 500 EGP</p>
                  </div>
                  <div className="p-3 border-x">
                    <h4 className="font-bold text-sm">30 Days Return</h4>
                    <p className="text-xs text-gray-500">Money back guarantee</p>
                  </div>
                  <div className="p-3">
                    <h4 className="font-bold text-sm">Secure Payment</h4>
                    <p className="text-xs text-gray-500">100% Protected</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}



