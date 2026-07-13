"use client";

import { useRouter } from "next/navigation";

import { Swiper, SwiperSlide } from "swiper/react";

import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    id: 1,
    title: "Welcome to Our Store",
    description:
      "Discover premium products with unbeatable prices and fast delivery.",
    image:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1600",
    button1: "Shop Now",
    button2: "Explore Products",
  },
  {
    id: 2,
    title: "Summer Collection 2026",
    description:
      "Explore the newest arrivals and exclusive fashion collection.",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600",
    button1: "Shop Now",
    button2: "View Collection",
  },
  {
    id: 3,
    title: "Big Sale Up To 50% OFF",
    description: "Grab your favorite products before the offer ends.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600",
    button1: "Shop Now",
    button2: "See Offers",
  },
];

export default function Hero() {
  const router = useRouter();

  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      navigation
      pagination={{ clickable: true }}
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
      loop
      className="h-162.5"
    >
      {slides.map((slide) => (
        <SwiperSlide key={slide.id}>
          <div
            className="relative h-162.5 bg-cover bg-center"
            style={{
              backgroundImage: `url(${slide.image})`,
            }}
          >
            <div className="absolute inset-0 bg-black/50"></div>

            <div className="relative z-10 max-w-7xl mx-auto h-full flex items-center px-6">
              <div className="max-w-2xl text-white">
                <span className="bg-white/20 px-4 py-2 rounded-full">
                  Welcome to Shopper
                </span>

                <h1 className="text-6xl font-extrabold mt-6">{slide.title}</h1>

                <p className="mt-6 text-xl text-gray-200">
                  {slide.description}
                </p>

                <div className="mt-10 flex gap-5">
                  <button
                    onClick={() => router.push("/login")}
                    className="bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-xl font-semibold"
                  >
                    {slide.button1}
                  </button>

                  <button
                    onClick={() => router.push("/product")}
                    className="border-2 border-white px-8 py-4 rounded-xl hover:bg-white hover:text-black"
                  >
                    {slide.button2}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
