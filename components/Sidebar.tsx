"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { FaChartBar, FaFileAlt, FaTachometerAlt, FaUserEdit } from "react-icons/fa";

import type { AppDispatch, RootState } from "@/redux/store";
import { closeSidebar } from "@/redux/sidebarSlice";

const Sidebar: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();

  const isOpen = useSelector(
    (state: RootState) => state.sidebar.isOpen
  );

  useEffect(() => {
    const handleResize = () => {
      dispatch(closeSidebar());
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [dispatch]);

  return (
    <aside
      className={`
        fixed left-0 top-16 z-40 h-[calc(100vh-4rem)] w-56
        border-r-2 border-gray-300 bg-white
        pt-4 text-gray-900
        transition-transform duration-300
        dark:border-gray-700 dark:bg-gray-900 dark:text-white
        md:top-0 md:h-full
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
      `}
    >
      {/* Logo */}
      <div className="mb-4 hidden items-center pl-7 text-3xl text-gray-700 dark:text-gray-300 md:flex">
        <FaUserEdit className="mr-2 text-4xl" />

        <p className="font-bold">Darkpan</p>
      </div>

      {/* User */}
      <div className="flex items-center px-5 py-2">
        <Image
          src="/images/formal-photo.jpg"
          alt="Mohammad Jm"
          width={48}
          height={48}
          className="mr-2 h-12 w-12 rounded-full object-cover"
        />

        <div>
          <h2 className="font-bold text-gray-900 dark:text-white">
            Mohammad Jm
          </h2>

          <h2 className="text-gray-500 dark:text-gray-300">
            Admin
          </h2>
        </div>
      </div>

      {/* Navigation */}
      <nav className="mt-3">
        {/* Dashboard */}
        <Link
          href="/"
          className="group mr-6 flex items-center rounded-r-full px-4 py-2 text-gray-500 transition-all duration-300 hover:border-l-4 hover:border-l-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:hover:border-l-gray-300 dark:hover:bg-black dark:hover:text-gray-300"
        >
          <div className="mr-2 flex items-center justify-center rounded-full bg-gray-200 p-2 dark:bg-gray-700">
            <FaTachometerAlt className="text-3xl" />
          </div>

          <p className="text-xl font-semibold">
            Dashboard
          </p>
        </Link>

        {/* Charts */}
        <Link
          href="/charts"
          className="group mr-6 flex items-center rounded-r-full px-4 py-2 text-gray-500 transition-all duration-300 hover:border-l-4 hover:border-l-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:hover:border-l-gray-300 dark:hover:bg-black dark:hover:text-gray-300"
        >
          <div className="mr-2 flex items-center justify-center rounded-full bg-gray-200 p-2 dark:bg-gray-700">
            <FaChartBar className="text-3xl" />
          </div>

          <p className="text-xl font-semibold">
            Charts
          </p>
        </Link>

        {/* Sign Up */}
        <Link
          href="/signup"
          className="group mr-6 flex items-center rounded-r-full px-4 py-2 text-gray-500 transition-all duration-300 hover:border-l-4 hover:border-l-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:hover:border-l-gray-300 dark:hover:bg-black dark:hover:text-gray-300"
        >
          <div className="mr-2 flex items-center justify-center rounded-full bg-gray-200 p-2 dark:bg-gray-700">
            <FaFileAlt className="text-3xl" />
          </div>

          <p className="text-xl font-semibold">
            Sign Up
          </p>
        </Link>
      </nav>
    </aside>
  );
};

export default Sidebar;