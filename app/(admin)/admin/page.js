import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import DashboardCharts from "@/app/components/DashboardCharts";
import Image from "next/image";

async function getDashboardData() {
  const [productsRes, usersRes, categoriesRes] = await Promise.all([
    fetch("https://api.escuelajs.co/api/v1/products", {
      cache: "no-store",
    }),
    fetch("https://api.escuelajs.co/api/v1/users", {
      cache: "no-store",
    }),
    fetch("https://api.escuelajs.co/api/v1/categories", {
      cache: "no-store",
    }),
  ]);

  const products = await productsRes.json();
  const users = await usersRes.json();
  const categories = await categoriesRes.json();

  const revenue = products.reduce((sum, item) => sum + item.price, 0);

  const categoryData = categories.map((cat) => ({
    name: cat.name,
    products: products.filter((p) => p.category.id === cat.id).length,
  }));

  const priceData = [
    {
      name: "< $50",
      value: products.filter((p) => p.price < 50).length,
    },
    {
      name: "$50-100",
      value: products.filter((p) => p.price >= 50 && p.price < 100).length,
    },
    {
      name: "$100-200",
      value: products.filter((p) => p.price >= 100 && p.price < 200).length,
    },
    {
      name: "$200+",
      value: products.filter((p) => p.price >= 200).length,
    },
  ];

  return {
    products,
    users,
    revenue,
    categoryData,
    priceData,
  };
}

export default async function AdminPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    redirect("/login");
  }

  const { products, users, revenue, categoryData, priceData } =
    await getDashboardData();

  return (
    <div className="space-y-8 text-indigo-600 p-6">
      <div className="bg-white rounded-xl shadow-md p-8">
        <h1 className="text-4xl font-bold">Welcome to Shopper Admin</h1>

        <p className="text-gray-600 mt-2">
          Manage your products, users and orders from one place.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-600">
          <p className="text-gray-500">Products</p>

          <h2 className="text-5xl font-bold mt-3 text-blue-600">
            {products.length}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-600">
          <p className="text-gray-500">Users</p>

          <h2 className="text-5xl font-bold mt-3 text-green-600">
            {users.length}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-yellow-500">
          <p className="text-gray-500">Categories</p>

          <h2 className="text-5xl font-bold mt-3 text-yellow-500">
            {categoryData.length}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500">
          <p className="text-gray-500">Revenue</p>

          <h2 className="text-4xl font-bold mt-3 text-red-500">${revenue}</h2>
        </div>
      </div>

      <DashboardCharts categoryData={categoryData} priceData={priceData} />
    </div>
  );
}
