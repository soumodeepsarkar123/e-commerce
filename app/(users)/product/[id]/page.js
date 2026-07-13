import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCartButton from "@/app/components/AddToCartButton";

async function getProduct(id) {
  const res = await fetch(`https://api.escuelajs.co/api/v1/products/${id}`, {
    cache: "no-store",
  });

  console.log("Fetching product:", id);
  console.log("Status:", res.status);

  if (!res.ok) {
    notFound();
  }

  return res.json();
}

export default async function ProductDetails({ params }) {
  const { id } = await params;

  const product = await getProduct(id);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <Link href="/product" className="text-blue-600 hover:underline">
        ← Back to Products
      </Link>

      <div className="grid md:grid-cols-2 gap-12 mt-8">
        <Image
          src={product.images?.[0]}
          alt={product.title}
          width={600}
          height={600}
          className="w-full rounded-xl shadow-lg"
        />

        <div>
          <h1 className="text-4xl text-black font-bold">{product.title}</h1>

          <p className="text-blue-500 mt-3 text-lg">{product.category?.name}</p>

          <h2 className="text-3xl text-blue-600 font-bold mt-6">
            ${product.price}
          </h2>

          <p className="text-gray-700 mt-6 leading-8">{product.description}</p>

          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  );
}
