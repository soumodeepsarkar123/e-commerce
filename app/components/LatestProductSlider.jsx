"use client";

import Link from "next/link";

import { Swiper, SwiperSlide } from "swiper/react";

import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Image from "next/image";

export default function LatestProductSlider({ products }) {
  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-5xl text-yellow-600 font-bold">
            Latest Products
          </h2>
        </div>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation
          pagination={{
            clickable: true,
          }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          loop
          spaceBetween={30}
          breakpoints={{
            320: {
              slidesPerView: 1,
            },
            640: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
            1280: {
              slidesPerView: 4,
            },
          }}
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <div className="bg-white text-blue-600 rounded-2xl shadow-lg overflow-hidden group hover:-translate-y-3 transition-all duration-500">
                <div className="overflow-hidden">
                  <Image
                    src={product.images[0]}
                    alt={product.title}
                    width={100}
                    height={100}
                    className="h-72 w-full object-cover group-hover:scale-110 transition duration-700"
                  />
                </div>

                <div className="p-6">
                  <p className="text-blue-600 font-semibold">
                    {product.category.name}
                  </p>

                  <h2 className="font-bold text-xl mt-2 line-clamp-2">
                    {product.title}
                  </h2>

                  <p className="text-gray-500 mt-3 line-clamp-3">
                    {product.description}
                  </p>

                  <div className="flex justify-between items-center mt-6">
                    <h1 className="text-3xl font-bold text-blue-600">
                      ${product.price}
                    </h1>

                    <Link
                      href={`/product/${product.id}`}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
                    >
                      Learn More
                    </Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
