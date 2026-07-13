import Image from "next/image";
import Link from "next/link";

async function getProducts() {
  const res = await fetch("https://api.escuelajs.co/api/v1/products", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  return res.json();
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-4xl text-blue-700 font-bold mb-10 text-center">
        All Products
      </h1>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl text-blue-400 shadow-md overflow-hidden hover:shadow-xl transition"
          >
            <Image
              src={product.images[0]}
              alt={product.title}
              width={400}
              height={300}
              className="w-full h-60 object-cover"
            />

            <div className="p-5">
              <h2 className="font-semibold text-lg line-clamp-2">
                {product.title}
              </h2>

              <p className="text-blue-600 font-bold text-xl mt-3">
                ${product.price}
              </p>

              <Link
                href={`/product/${product.id}`}
                className="block mt-5 bg-blue-600 text-white text-center py-2 rounded-lg hover:bg-blue-700"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
