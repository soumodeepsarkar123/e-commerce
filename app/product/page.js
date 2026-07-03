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
    <div className="max-w-7xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">Products</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="border rounded-xl shadow-md p-4 hover:shadow-xl transition"
          >
            <img
              src={product.images[0]}
              alt={product.title}
              className="w-full h-56 object-cover rounded-lg"
            />

            <h2 className="font-semibold text-lg mt-3">{product.title}</h2>

            <p className="text-gray-600 mt-2">${product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
