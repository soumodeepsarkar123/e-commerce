"use client";
import React from "react";
import { useRouter } from "next/navigation";
const Hero = () => {
  const router = useRouter();
  return (
    <div>
      <div className="bg-linear-to-r from-blue-600 via-indigo-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 flex flex-col items-center text-center">
          <span className="bg-white/20 px-4 py-1 rounded-full text-sm font-medium mb-6">
            Welcome to Shopper
          </span>

          <h2 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Welcome to Our Store
          </h2>

          <p className="mt-6 max-w-2xl text-lg md:text-xl text-gray-200">
            Discover our wide range of premium products and enjoy a seamless
            shopping experience with unbeatable prices, fast delivery, and
            secure payments.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => router.push("/login")}
              className="px-8 py-3 bg-orange-500 hover:bg-orange-600 rounded-lg font-semibold transition duration-300 shadow-lg"
            >
              Shop Now
            </button>

            <button
              onClick={() => router.push("/product")}
              className="px-8 py-3 border-2 border-white hover:bg-white hover:text-indigo-700 rounded-lg font-semibold transition duration-300"
            >
              Explore Products
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
