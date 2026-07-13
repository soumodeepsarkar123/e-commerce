// import Image from "next/image";
// import Link from "next/link";

// const getProducts = async () => {
//   const res = await fetch("https://api.escuelajs.co/api/v1/products", {
//     cache: "no-store",
//   });

//   if (!res.ok) {
//     throw new Error("Failed to fetch products");
//   }

//   return res.json();
// };
// const delProduct = async (id) => {
//   try {
//     const res = await fetch(`https://api.escuelajs.co/api/v1/products/${id}`, {
//       method: "DELETE",
//     });

//     if (!res.ok) {
//       throw new Error("Failed to delete product");
//     }
//   } catch (error) {
//     console.error("Error deleting product:", error);
//   }
// };

// const handleDelete = async (id) => {
//   if (confirm("Are you sure you want to delete this product?")) {
//     await delProduct(id);
//   }
// };

// export default async function ProductsPage() {
//   const products = await getProducts();

//   return (
//     <div className="p-8">
//       <div className="bg-white rounded-xl shadow-md p-6 mb-8">
//         <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
//           <div>
//             <h1 className="text-3xl font-bold text-gray-900">
//               Products Details Table
//             </h1>

//             <p className="mt-2 text-gray-600 max-w-2xl">
//               This is the products details table for the admin panel. You can
//               view, edit, and delete products from this table.
//             </p>
//           </div>
//         </div>
//       </div>

//       <div className="overflow-x-auto bg-white rounded-xl shadow-lg">
//         <table className="min-w-full">
//           <thead className="bg-slate-800 text-white">
//             <tr>
//               <th className="px-6 py-4 text-left">ID</th>
//               <th className="px-6 py-4 text-left">Image</th>
//               <th className="px-6 py-4 text-left">Title</th>
//               <th className="px-6 py-4 text-left">Description</th>
//               <th className="px-6 py-4 text-left">Category</th>
//               <th className="px-6 py-4 text-left">Price</th>
//               <th className="px-6 py-4 text-center">Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {products.slice(0, 100).map((product) => (
//               <tr
//                 key={product.id}
//                 className="border-b hover:bg-gray-50 transition"
//               >
//                 <td className="px-6 py-4 text-black">{product.id}</td>

//                 <td className="px-6 py-4">
//                   <Image
//                     src={product.images[0]}
//                     alt={product.title}
//                     width={70}
//                     height={70}
//                     className="rounded-lg object-cover"
//                   />
//                 </td>

//                 <td className="px-6 py-4 text-blue-500 font-medium">
//                   {product.title}
//                 </td>
//                 <td className="px-6 py-4 text-gray-600 line-clamp-2">
//                   {product.description}
//                 </td>

//                 <td className="px-6 py-4  text-blue-500">
//                   {product.category?.name}
//                 </td>

//                 <td className="px-6 py-4 font-semibold text-green-600">
//                   ${product.price}
//                 </td>

//                 <td className="px-6 py-4">
//                   <div className="flex justify-center gap-3">
//                     <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg">
//                       <Link href={`/admin/products/${product.id}/editproduct`}>
//                         Edit
//                       </Link>
//                     </button>

//                     <button
//                       className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
//                       onClick={() => handleDelete(product.id)}
//                     >
//                       Delete
//                     </button>
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch Products
  const getProducts = async () => {
    try {
      const res = await fetch("https://api.escuelajs.co/api/v1/products", {
        cache: "no-store",
      });

      if (!res.ok) {
        throw new Error("Failed to fetch products");
      }

      const data = await res.json();
      setProducts(data.slice(0, 100));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  // Delete Product
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmDelete) return;

    try {
      const res = await fetch(
        `https://api.escuelajs.co/api/v1/products/${id}`,
        {
          method: "DELETE",
        },
      );

      if (!res.ok) {
        throw new Error("Failed to delete product");
      }

      // Remove from table immediately
      setProducts((prevProducts) =>
        prevProducts.filter((product) => product.id !== id),
      );

      alert("Product deleted successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to delete product.");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-2xl font-bold">
        Loading...
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Products Details Table
            </h1>

            <p className="mt-2 text-gray-600 max-w-2xl">
              This is the products details table for the admin panel. You can
              view, edit and delete products.
            </p>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto bg-white rounded-xl shadow-lg">
        <table className="min-w-full">
          <thead className="bg-slate-800 text-white">
            <tr>
              <th className="px-6 py-4 text-left">ID</th>
              <th className="px-6 py-4 text-left">Image</th>
              <th className="px-6 py-4 text-left">Title</th>
              <th className="px-6 py-4 text-left">Description</th>
              <th className="px-6 py-4 text-left">Category</th>
              <th className="px-6 py-4 text-left">Price</th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr
                key={product.id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4 text-black">{product.id}</td>

                <td className="px-6 py-4">
                  <Image
                    src={product.images?.[0]}
                    alt={product.title}
                    width={70}
                    height={70}
                    className="rounded-lg object-cover"
                  />
                </td>

                <td className="px-6 py-4 text-blue-500 font-medium">
                  {product.title}
                </td>

                <td className="px-6 py-4 text-gray-600 line-clamp-2">
                  {product.description}
                </td>

                <td className="px-6 py-4 text-blue-500">
                  {product.category?.name}
                </td>

                <td className="px-6 py-4 font-semibold text-green-600">
                  ${product.price}
                </td>

                <td className="px-6 py-4">
                  <div className="flex justify-center gap-3">
                    <Link
                      href={`/admin/products/${product.id}/editproduct`}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => handleDelete(product.id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
