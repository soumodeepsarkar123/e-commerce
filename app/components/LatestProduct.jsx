import React from "react";
import Link from "next/link";

const getLatestProducts = async () => {
  const res = await fetch("https://api.escuelajs.co/api/v1/products", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch latest products");
  }

  return res.json();
};

const LatestProduct = async () => {
  const products = await getLatestProducts();

  return (
    <section className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1 rounded-full bg-blue-100 text-blue-600 font-semibold text-sm">
            New Collection
          </span>

          <h2 className="text-5xl font-extrabold text-gray-900 mt-4">
            Latest Products
          </h2>

          <p className="max-w-2xl mx-auto mt-5 text-gray-600 text-lg">
            Explore our newest arrivals carefully selected to bring you the
            latest trends, premium quality, and unbeatable prices.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.slice(0, 12).map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="w-full h-72 object-cover group-hover:scale-110 transition duration-500"
                />

                <span className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  NEW
                </span>

                <Link
                  href={"/productdetails"}
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white text-gray-800 font-semibold px-6 py-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition duration-300 hover:bg-blue-600 hover:text-white"
                >
                  Quick View
                </Link>
              </div>

              <div className="p-5">
                <p className="text-sm text-blue-600 font-medium">
                  {product.category?.name}
                </p>

                <h3 className="text-lg font-bold text-gray-800 mt-2 line-clamp-2 h-14">
                  {product.title}
                </h3>

                <p className="text-gray-500 text-sm mt-2 line-clamp-2 h-10">
                  {product.description}
                </p>

                <div className="flex items-center justify-between mt-6">
                  <span className="text-2xl font-bold text-blue-600">
                    ${product.price}
                  </span>

                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition">
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-14">
          <button className="bg-gray-900 hover:bg-black text-white px-10 py-4 rounded-full text-lg font-semibold transition">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default LatestProduct;
