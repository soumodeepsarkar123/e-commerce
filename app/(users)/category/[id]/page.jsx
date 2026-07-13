import Image from "next/image";
import Link from "next/link";

async function getCategoryProducts(id) {
  const res = await fetch(
    `https://api.escuelajs.co/api/v1/categories/${id}/products`,
    {
      cache: "no-store",
    },
  );

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  return res.json();
}

export default async function CategoryPage({ params }) {
  const { id } = await params;
  const products = await getCategoryProducts(id);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-4xl text-blue-600 font-bold mb-8 text-center">
        Category Products
      </h1>

      {products.length === 0 ? (
        <p className="text-center text-gray-500">No products found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/product/${product.id}`}
              className="border rounded-xl shadow hover:shadow-xl transition duration-300 overflow-hidden"
            >
              <Image
                src={product.images[0]}
                alt={product.title}
                width={300}
                height={300}
                className="w-full h-60 object-cover"
              />

              <div className="p-4">
                <h2 className="text-lg font-semibold line-clamp-2">
                  {product.title}
                </h2>

                <p className="text-gray-500 mt-2 line-clamp-2">
                  {product.description}
                </p>

                <p className="text-blue-600 font-bold text-xl mt-4">
                  ${product.price}
                </p>

                <button className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                  View Product
                </button>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
