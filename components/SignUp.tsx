"use client";

import React from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { useForm, SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "@tanstack/react-query";
import * as yup from "yup";

import { FaUserEdit } from "react-icons/fa";

import type { RootState } from "@/redux/store";

interface SignUpFormData {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const schema = yup.object({
  username: yup
    .string()
    .matches(
      /^[A-Za-z][A-Za-z0-9]{3,}$/,
      "Username must start with a letter and be at least 4 characters long."
    )
    .required("Username is required"),

  email: yup
    .string()
    .matches(
      /^[A-Za-z][A-Za-z0-9]{3,}@(gmail\.com|yahoo\.com)$/,
      "The email must start with a letter, have at least 4 characters before @, and end with @gmail.com or @yahoo.com."
    )
    .required("Email is required"),

  password: yup
    .string()
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{9,}$/,
      "Password must be at least 9 characters long and include uppercase letters, lowercase letters, and numbers."
    )
    .required("Password is required"),

  confirmPassword: yup
    .string()
    .oneOf(
      [yup.ref("password")],
      "Passwords must match"
    )
    .required("Confirm Password is required"),
});

const submitData = async (
  data: SignUpFormData
) => {
  const response = await axios.post(
    "https://your-api-endpoint.com/signup",
    data
  );

  return response.data;
};

const SignUp: React.FC = () => {
  const isOpen = useSelector(
    (state: RootState) => state.sidebar.isOpen
  );

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm<SignUpFormData>({
    resolver: yupResolver(schema),
    mode: "onChange",
  });

  const mutation = useMutation({
    mutationFn: submitData,

    onSuccess: (data) => {
      console.log("Success:", data);
    },

    onError: (error) => {
      console.error("Error:", error);
    },
  });

  const onSubmit: SubmitHandler<SignUpFormData> = (
    data
  ) => {
    mutation.mutate(data);
  };

  return (
    <main
      className={`
        min-h-screen
        bg-gray-100
        px-4
        py-8
        text-gray-900
        transition-all
        duration-300

        dark:bg-black
        dark:text-gray-300

        ${isOpen ? "md:ml-56" : "md:ml-0"}
      `}
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="
          mx-auto
          mb-7
          mt-4
          w-full
          max-w-2xl
          rounded-xl
          border-2
          border-gray-300
          bg-white
          p-6
          shadow-sm
          dark:border-gray-700
          dark:bg-gray-900
        "
      >
        {/* Header */}

        <div className="mb-6 flex items-center justify-between gap-4">
          <div className="flex items-center text-3xl text-gray-700 dark:text-gray-300">
            <FaUserEdit className="mr-2" />

            <p className="font-bold">
              Darkpan
            </p>
          </div>

          <p className="text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
            Sign Up
          </p>
        </div>

        {/* Username */}

        <div className="mb-2">
          <label
            htmlFor="username"
            className="mb-1 block text-gray-700 dark:text-gray-300"
          >
            Username
          </label>

          <input
            id="username"
            type="text"
            {...register("username", {
              onChange: () => trigger("username"),
            })}
            className={`
              w-full
              rounded-lg
              border-2
              bg-gray-100
              px-3
              py-2
              text-gray-900
              outline-none
              transition
              duration-300

              dark:bg-black
              dark:text-gray-300

              ${
                errors.username
                  ? "border-red-500"
                  : "border-transparent focus:border-gray-400 dark:focus:border-gray-500"
              }
            `}
          />
        </div>

        {errors.username && (
          <p className="mb-3 rounded-lg bg-red-100 p-2 text-sm text-red-600 dark:bg-gray-800 dark:text-red-400">
            {errors.username.message}
          </p>
        )}

        {/* Email */}

        <div className="mb-2">
          <label
            htmlFor="email"
            className="mb-1 block text-gray-700 dark:text-gray-300"
          >
            Email
          </label>

          <input
            id="email"
            type="email"
            {...register("email", {
              onChange: () => trigger("email"),
            })}
            className={`
              w-full
              rounded-lg
              border-2
              bg-gray-100
              px-3
              py-2
              text-gray-900
              outline-none
              transition
              duration-300

              dark:bg-black
              dark:text-gray-300

              ${
                errors.email
                  ? "border-red-500"
                  : "border-transparent focus:border-gray-400 dark:focus:border-gray-500"
              }
            `}
          />
        </div>

        {errors.email && (
          <p className="mb-3 rounded-lg bg-red-100 p-2 text-sm text-red-600 dark:bg-gray-800 dark:text-red-400">
            {errors.email.message}
          </p>
        )}

        {/* Password */}

        <div className="mb-2">
          <label
            htmlFor="password"
            className="mb-1 block text-gray-700 dark:text-gray-300"
          >
            Password
          </label>

          <input
            id="password"
            type="password"
            {...register("password", {
              onChange: () => trigger("password"),
            })}
            className={`
              w-full
              rounded-lg
              border-2
              bg-gray-100
              px-3
              py-2
              text-gray-900
              outline-none
              transition
              duration-300

              dark:bg-black
              dark:text-gray-300

              ${
                errors.password
                  ? "border-red-500"
                  : "border-transparent focus:border-gray-400 dark:focus:border-gray-500"
              }
            `}
          />
        </div>

        {errors.password && (
          <p className="mb-3 rounded-lg bg-red-100 p-2 text-sm text-red-600 dark:bg-gray-800 dark:text-red-400">
            {errors.password.message}
          </p>
        )}

        {/* Confirm Password */}

        <div className="mb-2">
          <label
            htmlFor="confirmPassword"
            className="mb-1 block text-gray-700 dark:text-gray-300"
          >
            Confirm Password
          </label>

          <input
            id="confirmPassword"
            type="password"
            {...register("confirmPassword", {
              onChange: () =>
                trigger("confirmPassword"),
            })}
            className={`
              w-full
              rounded-lg
              border-2
              bg-gray-100
              px-3
              py-2
              text-gray-900
              outline-none
              transition
              duration-300

              dark:bg-black
              dark:text-gray-300

              ${
                errors.confirmPassword
                  ? "border-red-500"
                  : "border-transparent focus:border-gray-400 dark:focus:border-gray-500"
              }
            `}
          />
        </div>

        {errors.confirmPassword && (
          <p className="mb-3 rounded-lg bg-red-100 p-2 text-sm text-red-600 dark:bg-gray-800 dark:text-red-400">
            {errors.confirmPassword.message}
          </p>
        )}

        {/* Options */}

        <div className="my-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center">
            <input
              type="checkbox"
              id="check"
              className="mr-2 h-4 w-4 cursor-pointer accent-gray-600"
            />

            <label
              htmlFor="check"
              className="text-lg text-gray-500 dark:text-gray-400"
            >
              Check me out
            </label>
          </div>

          <button
            type="button"
            className="text-left text-lg font-semibold text-gray-700 transition duration-300 hover:text-gray-500 dark:text-gray-300 dark:hover:text-gray-500"
          >
            Forgot Password
          </button>
        </div>

        {/* Submit */}

        <button
          type="submit"
          disabled={mutation.isPending}
          className="
            w-full
            cursor-pointer
            rounded-lg
            bg-gray-700
            py-3
            text-lg
            font-semibold
            text-white
            transition
            duration-300
            hover:bg-gray-600
            disabled:cursor-not-allowed
            disabled:opacity-50

            dark:bg-gray-600
            dark:hover:bg-gray-700
          "
        >
          {mutation.isPending
            ? "Submitting..."
            : "Sign Up"}
        </button>

        {/* Error */}

        {mutation.isError && (
          <p className="mt-4 rounded-lg bg-red-100 p-3 text-center text-red-600 dark:bg-gray-800 dark:text-red-400">
            Error occurred during submission!
          </p>
        )}

        {/* Success */}

        {mutation.isSuccess && (
          <p className="mt-4 rounded-lg bg-green-100 p-3 text-center text-green-600 dark:bg-gray-800 dark:text-green-400">
            Registration completed successfully!
          </p>
        )}
      </form>
    </main>
  );
};

export default SignUp;