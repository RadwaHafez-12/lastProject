"use client"
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface Slidertype {
    listofImg: string[],
    spaceBetween?: number,
    slidesPerView?: number,

}

export default function Slider({ listofImg, spaceBetween = 100, slidesPerView = 3 }: Slidertype) {
    return (


        <Swiper

            modules={[Navigation, Pagination]}

            spaceBetween={spaceBetween}
            slidesPerView={slidesPerView}
            loop
            navigation

            style={{
                "--swiper-navigation-color": "#ffffff",
                "--swiper-navigation-size": "30px",
            } as React.CSSProperties}

            pagination={{ clickable: true, bulletActiveClass: "bg-green-500! opacity-100! rounded-2xl w-3!" }}




        //   onSlideChange={() => console.log('slide change')}
        //   onSwiper={(swiper) => console.log(swiper)}
        >


            {listofImg.map((Image => <SwiperSlide>
                <div className="absolute inset-0  bg-linear-to-t from-green-500/90 to-green-400/50 z-10 flex flex-col justify-end p-6 text-white ">


                    <h3 className="text-2xl md:text-3xl font-bold mb-2 leading-tight">
                        Fresh Products Delivered to your Door                </h3>
                    <p className="text-sm md:text-base text-gray-200 mb-4 max-w-sm">
                        Get 20% off your first order                </p>

                    <button className="bg-white text-green-700 px-5 py-2 rounded-lg font-semibold w-fit text-sm hover:bg-gray-100 transition-colors">
                        Shop Now
                    </button>
                </div>
                <img src={Image} className='w-full h-100 object-cover  ' alt='slider' />
            </SwiperSlide>))}


        </Swiper>
    );
};