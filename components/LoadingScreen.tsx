"use client";

import React from "react";
import { FaUserEdit } from "react-icons/fa";

interface LoadingScreenProps {
  text?: string;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({
  text = "Loading...",
}) => {
  return (
    <div
      className="
        fixed
        inset-0
        z-[9999]
        flex
        min-h-screen
        items-center
        justify-center
        bg-white
        text-gray-900
        dark:bg-black
        dark:text-white
      "
    >
      <div className="flex flex-col items-center">

        {/* Logo */}

        <div
          className="
            mb-8
            flex
            items-center
            text-4xl
            font-bold
            text-gray-800
            dark:text-gray-200
          "
        >
          <FaUserEdit
            className="
              mr-3
              animate-pulse
              text-5xl
              text-blue-500
            "
          />

          <span>Darkpan</span>
        </div>

        {/* Spinner */}

        <div className="relative mb-6 h-16 w-16">

          <div
            className="
              absolute
              inset-0
              rounded-full
              border-4
              border-gray-200
              dark:border-gray-800
            "
          />

          <div
            className="
              absolute
              inset-0
              animate-spin
              rounded-full
              border-4
              border-transparent
              border-t-blue-500
              border-r-blue-500
            "
          />

        </div>

        {/* Loading text */}

        <p
          className="
            animate-pulse
            text-lg
            font-medium
            text-gray-500
            dark:text-gray-400
          "
        >
          {text}
        </p>

        {/* Progress dots */}

        <div className="mt-4 flex gap-2">
          <span
            className="
              h-2
              w-2
              animate-bounce
              rounded-full
              bg-blue-500
            "
          />

          <span
            className="
              h-2
              w-2
              animate-bounce
              rounded-full
              bg-blue-500
              [animation-delay:150ms]
            "
          />

          <span
            className="
              h-2
              w-2
              animate-bounce
              rounded-full
              bg-blue-500
              [animation-delay:300ms]
            "
          />
        </div>

      </div>
    </div>
  );
};

export default LoadingScreen;