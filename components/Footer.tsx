"use client";

import { useSelector } from "react-redux";

import type { RootState } from "@/redux/store";

const Footer: React.FC = () => {
  const isOpen = useSelector(
    (state: RootState) => state.sidebar.isOpen
  );

  return (
    <div
      className={`
        grid grid-cols-1 px-6 mt-6
        transition-all duration-300
        ${isOpen ? "md:ml-56" : "md:ml-0"}
      `}
    >
      <footer
        className="
          rounded-t-xl
          border-2 border-gray-300
          border-b-transparent
          bg-white
          p-4
          text-gray-900
          shadow-sm
          transition-colors
          duration-300

          dark:border-gray-700
          dark:border-b-transparent
          dark:bg-gray-900
          dark:text-white
        "
      >
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <h2 className="text-sm md:text-base">
            © Your Site Name, All Right Reserved.
          </h2>

          <div className="flex flex-col text-sm text-gray-500 dark:text-gray-400 md:text-right">
            <h2>Designed By HTML Codex</h2>
            <h2>Distributed By: ThemeWagon</h2>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;