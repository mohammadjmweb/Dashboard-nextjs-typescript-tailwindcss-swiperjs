"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { FaMoon, FaSun } from "react-icons/fa";

const ThemeToggle: React.FC = () => {
  const { theme, setTheme } = useTheme();

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button
        type="button"
        aria-label="Toggle theme"
        className="cursor-pointer rounded-full bg-gray-100 p-2 text-xl text-gray-700 dark:bg-black dark:text-yellow-400"
      >
        <FaMoon />
      </button>
    );
  }

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        theme === "dark"
          ? "Switch to light mode"
          : "Switch to dark mode"
      }
      title={
        theme === "dark"
          ? "Light Mode"
          : "Dark Mode"
      }
      className="rounded-full bg-gray-100 p-2 text-xl text-gray-700 transition-all duration-300 hover:bg-gray-200 hover:text-blue-500 dark:bg-black dark:text-yellow-400 dark:hover:bg-gray-800 dark:hover:text-yellow-300"
    >
      {theme === "dark" ? <FaSun /> : <FaMoon />}
    </button>
  );
};

export default ThemeToggle;