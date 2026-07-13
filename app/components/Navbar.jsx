"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FaShoppingCart, FaHeart, FaSearch, FaShopify } from "react-icons/fa";
import { FcAbout } from "react-icons/fc";
import { MdContactPage } from "react-icons/md";
import { AiOutlineProduct } from "react-icons/ai";
import { FaMoon, FaSun } from "react-icons/fa";
import { useTheme } from "@/app/context/ThemeContext";

const Navbar = () => {
  const [cartCount, setCartCount] = useState(0);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartCount(cart.length);

    const fetchProducts = async () => {
      try {
        const res = await fetch("https://api.escuelajs.co/api/v1/products");
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProducts();

    const fetchCategories = async () => {
      try {
        const res = await fetch("https://api.escuelajs.co/api/v1/categories");
        const data = await res.json();

        setCategories(data.slice(0, 4));
      } catch (error) {
        console.log(error);
      }
    };

    fetchCategories();
  }, []);

  const handleSearch = (e) => {
    if (e.key !== "Enter") return;

    if (!search.trim()) return;

    const product = products.find((item) =>
      item.title.toLowerCase().includes(search.toLowerCase()),
    );

    if (product) {
      router.push(`/search?q=${search}`);
      setSearch("");
    } else {
      alert("Product not found");
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="bg-blue-600 p-2 rounded-xl shadow-md group-hover:scale-105 transition duration-300">
            <FaShopify className="text-3xl text-white" />
          </div>

          <h1 className="text-3xl font-extrabold text-gray-800 tracking-wide">
            Shopper
          </h1>
        </Link>

        <div className="hidden lg:flex items-center bg-gray-100 border  border-gray-300 rounded-full px-4 py-2 w-105 focus-within:ring-2 focus-within:ring-blue-500 transition">
          <FaSearch className="text-gray-500 mr-3" />

          <input
            type="text"
            placeholder="Search for products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleSearch}
            className="bg-transparent w-full outline-none text-gray-700 placeholder:text-gray-400"
          />
        </div>

        <div className="flex items-center gap-5">
          <Link
            href="/about"
            className="hover:scale-110 transition duration-300"
          >
            <FcAbout className="text-3xl" />
          </Link>

          <Link
            href="/contact"
            className="hover:text-blue-600 transition duration-300"
          >
            <MdContactPage className="text-3xl text-gray-700" />
          </Link>
          <Link
            href="/product"
            className="hover:text-blue-600 transition duration-300"
          >
            <AiOutlineProduct className="text-3xl text-gray-700" />
          </Link>

          <button className="relative hover:scale-110 transition duration-300">
            <FaHeart className="text-2xl text-gray-700 hover:text-red-500" />
          </button>

          <Link
            href="/cart"
            className="relative hover:scale-110 transition duration-300"
          >
            <FaShoppingCart className="text-2xl text-gray-700 hover:text-blue-600" />

            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow">
              {cartCount}
            </span>
          </Link>

          <button
            onClick={toggleTheme}
            className="text-2xl p-2 rounded-full hover:bg-blue-600 dark:hover:bg-black"
          >
            {theme === "light" ? <FaMoon /> : <FaSun />}
          </button>

          <Link
            href="/login"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-semibold shadow-md hover:shadow-lg transition duration-300"
          >
            Log In / Sign Up
          </Link>
        </div>
      </div>

      {/* Categories */}
      <div className="bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <ul className="flex justify-center items-center gap-10 py-4 overflow-x-auto whitespace-nowrap">
            {categories.map((category) => (
              <li key={category.id}>
                <Link
                  href={`/category/${category.id}`}
                  className="relative text-gray-700 font-semibold tracking-wide hover:text-blue-600 transition duration-300 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-blue-600 after:transition-all hover:after:w-full"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
// ${encodeURIComponent(search.trim())}
