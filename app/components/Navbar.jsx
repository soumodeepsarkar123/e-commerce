import Link from "next/link";
import React from "react";
import { FaHome } from "react-icons/fa";
import { FaShopify } from "react-icons/fa6";
import { MdContactPage } from "react-icons/md";
import { SlLogin } from "react-icons/sl";
import { AiOutlineProduct } from "react-icons/ai";
import { FcAbout } from "react-icons/fc";
import { SiSimplelogin } from "react-icons/si";
const Navbar = () => {
  return (
    <nav className="bg-blue-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <div className="flex items-center gap-2">
          <FaShopify className="text-3xl cursor-pointer hover:text-blue-500" />
          <h2 className="text-2xl font-bold cursor-pointer">Shopper</h2>
        </div>

        <ul className="flex gap-8 text-lg font-medium">
          <li className="flex items-center gap-2">
            <FaHome className="cursor-pointer hover:text-green-500" />
            <Link
              href="/"
              className="hover:text-gray-300 transition duration-200"
            >
              Home
            </Link>
          </li>
          <li className="flex items-center gap-2">
            <FcAbout className="cursor-pointer hover:text-green-500" />
            <Link
              href="/about"
              className="hover:text-gray-300 transition duration-200"
            >
              About
            </Link>
          </li>
          <li className="flex items-center gap-2">
            <AiOutlineProduct className="cursor-pointer hover:text-green-500" />
            <Link
              href="/product"
              className="hover:text-gray-300 transition duration-200"
            >
              Product
            </Link>
          </li>
          <li className="flex items-center gap-2">
            <SlLogin className="cursor-pointer hover:text-green-500" />
            <Link
              href="/login"
              className="hover:text-gray-300 transition duration-200"
            >
              Login
            </Link>
          </li>
          <li className="flex items-center gap-2">
            <SiSimplelogin className="cursor-pointer hover:text-green-500" />
            <Link
              href="/register"
              className="hover:text-gray-300 transition duration-200"
            >
              Sign Up
            </Link>
          </li>
          <li className="flex items-center gap-2">
            <MdContactPage className="cursor-pointer hover:text-green-500" />
            <Link
              href="/contact"
              className="hover:text-gray-300 transition duration-200"
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
