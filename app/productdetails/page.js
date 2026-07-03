import React from "react";
import Image from "next/image";

const getProducts = async () => {
  const res = await fetch("https://api.escuelajs.co/api/v1/products", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch product details");
  }

  return res.json();
};

const page = async () => {
  const products = await getProducts();

  return (
    <div>
      <div className="min-h-screen bg-linear-to-br from-blue-100 via-white to-purple-100 flex items-center justify-center px-4">
        <h1 className="text-4xl font-bold text-center mt-8">
          Product Details Page
        </h1>
        <p className="text-center text-gray-600 mt-4">
          Welcome to the Product Details Page
        </p>
      </div>
      <div>
        <h2 className="text-3xl font-bold text-center mt-8">
          Product Information
        </h2>
        <p className="text-center text-gray-600 mt-4">
          Here you can find detailed information about our products.
        </p>
      </div>
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl shadow-md p-6">
              <Image
                src={product.images[0]}
                alt={product.title}
                width={600}
                height={400}
                className="w-full h-64 object-cover rounded-xl mb-4"
              />
              <div className="mb-4">
                <p className="text-sm text-blue-600 font-medium">
                  {product.category?.name}
                </p>
                <h3 className="text-xl font-semibold mt-2">{product.title}</h3>
                <p className="text-gray-600 mt-2">{product.description}</p>
                <p className="text-2xl font-bold text-blue-600">
                  ${product.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default page;
