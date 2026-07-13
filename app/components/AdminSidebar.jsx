"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Cookies from "js-cookie";
import {
  FaTachometerAlt,
  FaBoxOpen,
  FaUsers,
  FaShoppingCart,
  FaPlusCircle,
  FaHome,
  FaSignOutAlt,
} from "react-icons/fa";

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const menuItems = [
    {
      title: "Dashboard",
      href: "/admin",
      icon: <FaTachometerAlt />,
    },
    {
      title: "Products Details Table",
      href: "/admin/products",
      icon: <FaBoxOpen />,
    },
    {
      title: "Add Product",
      href: "/admin/add",
      icon: <FaPlusCircle />,
    },
    {
      title: "Users",
      href: "/admin/userlist",
      icon: <FaUsers />,
    },
    {
      title: "Orders",
      href: "/admin/orders",
      icon: <FaShoppingCart />,
    },
  ];

  const handleLogout = () => {
    Cookies.remove("token");
    router.push("/login");
  };

  return (
    <aside className="w-72 min-h-screen bg-slate-900 text-white shadow-lg flex flex-col">
      <div className="border-b border-slate-700 p-6">
        <h1 className="text-3xl font-bold text-center text-blue-400">
          Shopper
        </h1>
        <p className="text-center text-gray-400 text-sm mt-2">Admin Panel</p>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 ${
                  pathname === item.href
                    ? "bg-blue-600 text-white"
                    : "hover:bg-slate-800 hover:text-white text-gray-300"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="font-medium">{item.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-slate-700 p-4 space-y-2">
        <Link
          href="/"
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 transition"
        >
          <FaHome />
          <span>Go to Website</span>
        </Link>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-red-600 hover:bg-red-700 transition"
        >
          <FaSignOutAlt />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
