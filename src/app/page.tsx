
import Image from "next/image";
import ProductCard from "./_components/ProductCard/ProductCard";
import { getAllProducts } from "@/service/product";
import slide1 from "../assets/images/slide.png"
import slide2 from "../assets/images/slide.png"
import Slider from "./_components/Slider";
import ShippingCard from "./_components/ShippingCard";
import { lazy, Suspense } from "react";
import getMytoken from "@/utils/getMytoken";
const ShopbyCateogryLazy= lazy(()=> import( "./_components/ShopbyCateogry"))


const images = [slide1.src, slide2.src]

export default async function Home() {


  const Products = await getAllProducts()
  getMytoken()

  return (

    <>


      <Slider listofImg={images} slidesPerView={1} />
      <ShippingCard />
     
     <Suspense fallback={<div className="h-30 w-full bg-green-900 text-center text-2xl ">Loading</div>}>
       <ShopbyCateogryLazy/>
     </Suspense>


      {/* product card */}

      <div className="flex items-center gap-3 ms-30 mt-3">
        <div className="h-8 w-1.5 bg-linear-to-b from-emerald-500 to-emerald-700 rounded-full">
        </div><h2 className="text-3xl font-bold text-gray-800">Featured
          <span className="text-emerald-600"> Products
          </span>
        </h2>
      </div>

      <div className="container w-10/12 mx-auto  p-5 grid gap-3 md:grid-cols-4 xl:grid-cols-5 mt-3 ">
        {Products?.map((product) => <ProductCard key={product._id} product={product} />)}

      </div>


    </>
  );
}
