"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import {
  format,
  addMonths,
  isToday,
  eachDayOfInterval,
  startOfMonth,
  startOfWeek,
} from "date-fns";

import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import {
  FaChartArea,
  FaChartBar,
  FaChartLine,
  FaChartPie,
} from "react-icons/fa";
import { FaCheck, FaX } from "react-icons/fa6";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import type { RootState } from "@/redux/store";

import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";

interface SliderImage {
  src: string;
  caption: string;
}

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

interface User {
  id: number;
  name: string;
  username: string;
  phone: string;
}

const images: SliderImage[] = [
  {
    src: "/images/nature1.jpg",
    caption: "Picture 1",
  },
  {
    src: "/images/nature2.jpg",
    caption: "Picture 2",
  },
  {
    src: "/images/nature3.jpg",
    caption: "Picture 3",
  },
  {
    src: "/images/nature4.jpg",
    caption: "Picture 4",
  },
];

const weekDays = [
  "Su",
  "Mo",
  "Tu",
  "We",
  "Th",
  "Fr",
  "Sa",
];

const Dashboard: React.FC = () => {
  const isOpen = useSelector(
    (state: RootState) => state.sidebar.isOpen
  );

  const [todos, setTodos] = useState<Todo[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [currentDate, setCurrentDate] = useState<Date>(
    new Date()
  );

  /* ----------------------------------
     Fetch Todos
  ---------------------------------- */

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const response = await axios.get<Todo[]>(
          "https://jsonplaceholder.typicode.com/todos"
        );

        setTodos(response.data);
      } catch (error) {
        console.error(
          "Failed to fetch todos:",
          error
        );
      }
    };

    fetchTodos();
  }, []);

  /* ----------------------------------
     Fetch Users
  ---------------------------------- */

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get<User[]>(
          "https://jsonplaceholder.typicode.com/users"
        );

        setUsers(response.data);
      } catch (error) {
        console.error(
          "Failed to fetch users:",
          error
        );
      }
    };

    fetchUsers();
  }, []);

  /* ----------------------------------
     Calendar
  ---------------------------------- */

  const monthStart = startOfMonth(currentDate);

  const monthEnd = new Date(
    monthStart.getFullYear(),
    monthStart.getMonth() + 1,
    0
  );

  const monthName = format(
    monthStart,
    "MMMM yyyy"
  );

  const start = startOfWeek(monthStart, {
    weekStartsOn: 0,
  });

  const weeks: Date[][] = [];

  let currentWeek: Date[] = [];

  for (const day of eachDayOfInterval({
    start,
    end: monthEnd,
  })) {
    currentWeek.push(day);

    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }

  if (currentWeek.length) {
    weeks.push(currentWeek);
  }

  return (
    <>
      {/* =========================================
          Sidebar
      ========================================= */}

      <Sidebar />

      {/* =========================================
          Header
      ========================================= */}

      <Header />

      {/* =========================================
          Dashboard Content
      ========================================= */}

      <div
        className={`
          min-h-screen
          bg-gray-100
          pt-16
          text-gray-900
          transition-all
          duration-300
          dark:bg-black
          dark:text-white
          ${isOpen ? "md:ml-56" : "md:ml-0"}
        `}
      >
        {/* =========================================
            Image Slider
        ========================================= */}

        <section className="m-6 overflow-hidden rounded-xl border-2 border-gray-300 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-900">
          <div className="relative h-[250px] p-4 md:h-[500px] md:p-6">
            <Swiper
              modules={[
                Autoplay,
                Navigation,
                Pagination,
              ]}
              slidesPerView={1}
              loop
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              navigation={{
                prevEl: ".dashboard-prev",
                nextEl: ".dashboard-next",
              }}
              pagination={{
                clickable: true,
              }}
              className="h-full w-full"
            >
              {images.map((image, index) => (
                <SwiperSlide key={image.src}>
                  <div className="relative mx-auto h-full w-full overflow-hidden rounded-lg md:w-3/4">
                    <Image
                      src={image.src}
                      alt={image.caption}
                      fill
                      priority={index === 0}
                      className="object-cover"
                    />

                    <div className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-lg bg-gray-700/90 px-5 py-2 text-center text-lg font-bold text-white backdrop-blur-sm">
                      {image.caption}
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Previous */}

            <button
              type="button"
              aria-label="Previous slide"
              className="dashboard-prev absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-gray-700/80 text-white transition hover:bg-gray-600 md:left-8"
            >
              <FaArrowLeft />
            </button>

            {/* Next */}

            <button
              type="button"
              aria-label="Next slide"
              className="dashboard-next absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-gray-700/80 text-white transition hover:bg-gray-600 md:right-8"
            >
              <FaArrowRight />
            </button>
          </div>
        </section>

        {/* =========================================
            Statistics Cards
        ========================================= */}

        <section className="my-6 grid grid-cols-1 gap-6 px-6 lg:grid-cols-2 xl:grid-cols-4">
          <div className="flex items-center justify-between rounded-xl border-2 border-gray-300 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900">
            <FaChartLine className="text-6xl text-blue-500" />

            <div className="flex flex-col justify-between text-xl">
              <h2>Today Sale</h2>
              <h2 className="font-bold">$1234</h2>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl border-2 border-gray-300 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900">
            <FaChartBar className="text-6xl text-green-500" />

            <div className="flex flex-col justify-between text-xl">
              <h2>Total Sale</h2>
              <h2 className="font-bold">$1234</h2>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl border-2 border-gray-300 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900">
            <FaChartArea className="text-6xl text-yellow-500" />

            <div className="flex flex-col justify-between text-xl">
              <h2>Today Revenue</h2>
              <h2 className="font-bold">$1234</h2>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl border-2 border-gray-300 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900">
            <FaChartPie className="text-6xl text-red-500" />

            <div className="flex flex-col justify-between text-xl">
              <h2>Total Revenue</h2>
              <h2 className="font-bold">$1234</h2>
            </div>
          </div>
        </section>

        {/* =========================================
            Users Table
        ========================================= */}

        <section className="my-6 px-6">
          <div className="overflow-x-auto rounded-xl border-2 border-gray-300 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900">
            <div className="mb-2 flex items-center justify-between text-xl font-semibold">
              <h2>Users Information</h2>

              <button
                type="button"
                className="text-gray-500 transition hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-500"
              >
                Show All
              </button>
            </div>

            <table className="w-full min-w-[600px] border-2 border-gray-300 text-center dark:border-gray-600">
              <thead>
                <tr className="border-2 border-gray-300 bg-gray-200 dark:border-gray-600 dark:bg-gray-700">
                  <th className="border-2 border-gray-300 p-2 dark:border-gray-600">
                    ID
                  </th>

                  <th className="border-2 border-gray-300 p-2 dark:border-gray-600">
                    Name
                  </th>

                  <th className="border-2 border-gray-300 p-2 dark:border-gray-600">
                    Username
                  </th>

                  <th className="border-2 border-gray-300 p-2 dark:border-gray-600">
                    Phone
                  </th>
                </tr>
              </thead>

              <tbody>
                {users.slice(0, 5).map((user) => (
                  <tr
                    key={user.id}
                    className="border-2 border-gray-300 bg-gray-100 transition hover:bg-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:hover:bg-gray-900"
                  >
                    <td className="border-2 border-gray-300 p-2 dark:border-gray-600">
                      {user.id}
                    </td>

                    <td className="border-2 border-gray-300 p-2 dark:border-gray-600">
                      {user.name}
                    </td>

                    <td className="border-2 border-gray-300 p-2 dark:border-gray-600">
                      {user.username}
                    </td>

                    <td className="border-2 border-gray-300 p-2 dark:border-gray-600">
                      {user.phone}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* =========================================
            Messages / Calendar / Todo
        ========================================= */}

        <section className="grid grid-cols-1 gap-6 px-6 pb-6 lg:grid-cols-2 xl:grid-cols-3">
          {/* Messages */}

          <div className="rounded-xl border-2 border-gray-300 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900">
            <div className="mb-2 flex items-center justify-between text-xl font-semibold">
              <h2>Messages</h2>

              <button
                type="button"
                className="text-gray-500 transition hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-500"
              >
                Show All
              </button>
            </div>

            {[1, 2, 3, 4].map((message, index) => (
              <div key={message}>
                <div className="my-4 flex">
                  <Image
                    src="/images/formal-photo.jpg"
                    alt="User"
                    width={60}
                    height={60}
                    className="mr-2 h-14 w-14 rounded-full object-cover"
                  />

                  <div className="flex w-full flex-col justify-between">
                    <div className="flex justify-between gap-2">
                      <h2 className="font-semibold">
                        Mohammad Jm
                      </h2>

                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        15 minutes ago
                      </span>
                    </div>

                    <h2 className="text-gray-600 dark:text-gray-300">
                      Short message goes here
                    </h2>
                  </div>
                </div>

                {index !== 3 && (
                  <hr className="border-gray-300 dark:border-gray-700" />
                )}
              </div>
            ))}
          </div>

          {/* Calendar */}

          <div className="rounded-xl border-2 border-gray-300 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900">
            <div className="mb-3 flex items-center justify-between text-xl font-semibold">
              <h2>Calendar</h2>

              <button
                type="button"
                className="text-gray-500 transition hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-500"
              >
                Show All
              </button>
            </div>

            <div className="mb-3 flex items-center justify-between px-2 text-xl md:px-4 md:text-2xl">
              <button
                type="button"
                aria-label="Previous month"
                onClick={() =>
                  setCurrentDate(
                    addMonths(currentDate, -1)
                  )
                }
                className="rounded-lg p-2 transition hover:bg-gray-200 dark:hover:bg-gray-300 dark:hover:text-blue-950"
              >
                <FaArrowLeft />
              </button>

              <h1 className="font-semibold">
                {monthName}
              </h1>

              <button
                type="button"
                aria-label="Next month"
                onClick={() =>
                  setCurrentDate(
                    addMonths(currentDate, 1)
                  )
                }
                className="rounded-lg p-2 transition hover:bg-gray-200 dark:hover:bg-gray-300 dark:hover:text-blue-950"
              >
                <FaArrowRight />
              </button>
            </div>

            <table className="w-full border-collapse text-center text-gray-600 dark:text-gray-300">
              <thead>
                <tr>
                  {weekDays.map((day) => (
                    <th
                      key={day}
                      className="p-1 text-sm md:p-2"
                    >
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {weeks.map((week, index) => (
                  <tr key={index}>
                    {week.map((day) => (
                      <td
                        key={day.toISOString()}
                        className={`
                          cursor-pointer rounded-lg p-1 text-sm
                          transition-colors
                          hover:bg-gray-200
                          hover:text-blue-950
                          dark:hover:bg-gray-300

                          ${
                            isToday(day)
                              ? "bg-gray-500 text-white"
                              : ""
                          }
                        `}
                      >
                        {day.getDate()}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Todo */}

          <div className="overflow-x-auto rounded-xl border-2 border-gray-300 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900">
            <div className="mb-4 flex items-center justify-between text-xl font-semibold">
              <h2>To Do List</h2>

              <button
                type="button"
                className="text-gray-500 transition hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-500"
              >
                Show All
              </button>
            </div>

            <table className="w-full min-w-[400px] text-center">
              <thead>
                <tr className="border-2 border-gray-300 bg-gray-200 dark:border-gray-600 dark:bg-gray-700">
                  <th className="border-2 border-gray-300 p-1 dark:border-gray-600">
                    ID
                  </th>

                  <th className="border-2 border-gray-300 p-1 dark:border-gray-600">
                    Title
                  </th>

                  <th className="border-2 border-gray-300 p-1 dark:border-gray-600">
                    Completed
                  </th>
                </tr>
              </thead>

              <tbody>
                {todos.slice(0, 5).map((todo) => (
                  <tr
                    key={todo.id}
                    className="border-2 border-gray-300 bg-gray-100 transition hover:bg-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:hover:bg-gray-900"
                  >
                    <td className="border-2 border-gray-300 dark:border-gray-600">
                      {todo.id}
                    </td>

                    <td className="border-2 border-gray-300 p-1 text-left dark:border-gray-600">
                      {todo.title}
                    </td>

                    <td className="border-2 border-gray-300 dark:border-gray-600">
                      {todo.completed ? (
                        <FaCheck className="mx-auto text-green-500" />
                      ) : (
                        <FaX className="mx-auto text-red-500" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
};

export default Dashboard;