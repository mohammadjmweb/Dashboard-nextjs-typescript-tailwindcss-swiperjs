"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { useTheme } from "next-themes";

import {
  FaAngleDown,
  FaBell,
  FaEnvelope,
  FaMoon,
  FaSun,
  FaUserEdit,
} from "react-icons/fa";
import { FiMenu } from "react-icons/fi";

import { RootState } from "@/redux/store";
import { toggleMenu } from "@/redux/menuSlice";
import { toggleSidebar } from "@/redux/sidebarSlice";

const Header: React.FC = () => {
  const dispatch = useDispatch();

  const isOpen = useSelector(
    (state: RootState) => state.sidebar.isOpen
  );

  const activeMenu = useSelector(
    (state: RootState) => state.menu.activeMenu
  );

  const { theme, setTheme } = useTheme();

  // مهم برای جلوگیری از Hydration Error
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleToggleMenu = (menuIndex: number) => {
    dispatch(toggleMenu(menuIndex));
  };

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <header
      className={`
        sticky top-0 z-30
        flex h-16 items-center justify-between
        border-b-2 border-gray-300
        bg-white p-4 text-gray-900
        shadow-sm
        transition-all duration-300
        dark:border-gray-700
        dark:bg-gray-900
        dark:text-white
        ${isOpen ? "md:ml-56" : "md:ml-0"}
      `}
    >
      {/* LEFT */}
      <div className="flex items-center">
        {/* Mobile Logo */}
        <FaUserEdit className="mr-2 block text-4xl text-blue-500 md:hidden" />

        {/* Sidebar Toggle */}
        <button
          type="button"
          aria-label="Toggle sidebar"
          onClick={() => dispatch(toggleSidebar())}
          className="
            mr-4 rounded-full
            bg-gray-100 p-2
            text-2xl text-gray-700
            transition-colors
            hover:bg-gray-200
            dark:bg-black
            dark:text-gray-300
            dark:hover:bg-gray-800
          "
        >
          <FiMenu />
        </button>

        {/* Search */}
        <input
          type="search"
          placeholder="Search..."
          className="
            hidden rounded-lg
            bg-gray-100
            px-3 py-2
            text-gray-900
            outline-none
            placeholder:text-gray-500
            focus:ring-2
            focus:ring-blue-500
            dark:bg-black
            dark:text-white
            dark:placeholder:text-gray-500
            md:block
          "
        />
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-2 text-gray-900 dark:text-white md:gap-4">

        {/* Theme Toggle */}
        <button
          type="button"
          aria-label="Toggle theme"
          onClick={toggleTheme}
          className="
            rounded-full
            bg-gray-100
            p-2
            text-xl
            text-gray-700
            transition-colors
            hover:bg-gray-200
            dark:bg-black
            dark:text-yellow-400
            dark:hover:bg-gray-800
          "
        >
          {/* تا قبل از mount هیچ آیکونی رندر نمی‌شود */}
          {!mounted ? (
            <span className="block h-5 w-5" />
          ) : theme === "dark" ? (
            <FaSun />
          ) : (
            <FaMoon />
          )}
        </button>

        {/* MESSAGES */}
        <div className="relative">
          <button
            type="button"
            onClick={() => handleToggleMenu(1)}
            className="
              flex items-center
              outline-none
              hover:text-gray-500
              dark:hover:text-gray-300
            "
          >
            <div className="rounded-full bg-gray-100 p-2 dark:bg-black">
              <FaEnvelope className="text-xl" />
            </div>

            <p className="ml-2 hidden text-lg lg:block">
              Messages
            </p>

            <FaAngleDown
              className={`
                mx-2 transition-transform duration-300
                ${activeMenu === 1 ? "rotate-180" : ""}
              `}
            />
          </button>

          {activeMenu === 1 && (
            <div
              className="
                absolute right-0 top-[51px]
                w-[250px]
                overflow-hidden
                rounded-b-lg
                border-2
                border-gray-300
                bg-white
                shadow-lg
                dark:border-gray-700
                dark:bg-gray-900
              "
            >
              {[
                "Jane",
                "Joun",
                "Jack",
              ].map((name) => (
                <React.Fragment key={name}>
                  <div className="flex p-2 transition-colors hover:bg-gray-100 dark:hover:bg-black">
                    <Image
                      src="/images/formal-photo.jpg"
                      alt={name}
                      width={70}
                      height={70}
                      className="mr-2 h-[70px] w-[70px] rounded-full object-cover"
                    />

                    <div className="flex flex-col justify-center">
                      <h2 className="font-bold text-gray-900 dark:text-white">
                        {name} sent you a message
                      </h2>

                      <p className="text-gray-500 dark:text-gray-400">
                        15 minutes ago
                      </p>
                    </div>
                  </div>

                  <hr className="border-gray-200 dark:border-gray-700" />
                </React.Fragment>
              ))}

              <button
                type="button"
                className="
                  w-full py-2
                  text-center
                  text-gray-500
                  transition-colors
                  hover:bg-gray-100
                  dark:text-gray-400
                  dark:hover:bg-black
                "
              >
                All messages
              </button>
            </div>
          )}
        </div>

        {/* NOTIFICATIONS */}
        <div className="relative">
          <button
            type="button"
            onClick={() => handleToggleMenu(2)}
            className="
              flex items-center
              outline-none
              hover:text-gray-500
              dark:hover:text-gray-300
            "
          >
            <div className="rounded-full bg-gray-100 p-2 dark:bg-black">
              <FaBell className="text-xl" />
            </div>

            <p className="ml-2 hidden text-lg lg:block">
              Notifications
            </p>

            <FaAngleDown
              className={`
                mx-2 transition-transform duration-300
                ${activeMenu === 2 ? "rotate-180" : ""}
              `}
            />
          </button>

          {activeMenu === 2 && (
            <div
              className="
                absolute right-0 top-[51px]
                w-[190px]
                overflow-hidden
                rounded-b-lg
                border-2
                border-gray-300
                bg-white
                shadow-lg
                dark:border-gray-700
                dark:bg-gray-900
              "
            >
              {[
                "Profile updated",
                "New user added",
                "Password changed",
              ].map((notification) => (
                <React.Fragment key={notification}>
                  <div className="flex flex-col p-2 hover:bg-gray-100 dark:hover:bg-black">
                    <h2 className="font-bold text-gray-900 dark:text-white">
                      {notification}
                    </h2>

                    <p className="text-gray-500 dark:text-gray-400">
                      15 minutes ago
                    </p>
                  </div>

                  <hr className="border-gray-200 dark:border-gray-700" />
                </React.Fragment>
              ))}

              <button
                type="button"
                className="
                  w-full py-2
                  text-center
                  text-gray-500
                  hover:bg-gray-100
                  dark:text-gray-400
                  dark:hover:bg-black
                "
              >
                See all notifications
              </button>
            </div>
          )}
        </div>

        {/* PROFILE */}
        <div className="relative">
          <button
            type="button"
            onClick={() => handleToggleMenu(3)}
            className="
              flex items-center
              outline-none
              hover:text-gray-500
              dark:hover:text-gray-300
            "
          >
            <Image
              src="/images/formal-photo.jpg"
              alt="Mohammad Jm"
              width={44}
              height={44}
              className="h-11 w-11 rounded-full object-cover"
            />

            <p className="ml-2 hidden text-lg lg:block">
              Profile
            </p>

            <FaAngleDown
              className={`
                ml-2 transition-transform duration-300
                ${activeMenu === 3 ? "rotate-180" : ""}
              `}
            />
          </button>

          {activeMenu === 3 && (
            <div
              className="
                absolute right-0 top-[55px]
                w-[150px]
                overflow-hidden
                rounded-b-lg
                border-2
                border-gray-300
                bg-white
                py-2
                shadow-lg
                dark:border-gray-700
                dark:bg-gray-900
              "
            >
              <button
                type="button"
                className="
                  block w-full px-2 py-1
                  text-center
                  text-gray-600
                  hover:bg-gray-100
                  dark:text-gray-400
                  dark:hover:bg-black
                "
              >
                My Profile
              </button>

              <button
                type="button"
                className="
                  block w-full px-2 py-1
                  text-center
                  text-gray-600
                  hover:bg-gray-100
                  dark:text-gray-400
                  dark:hover:bg-black
                "
              >
                Settings
              </button>

              <button
                type="button"
                className="
                  block w-full px-2 py-1
                  text-center
                  text-gray-600
                  hover:bg-gray-100
                  dark:text-gray-400
                  dark:hover:bg-black
                "
              >
                Log Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;