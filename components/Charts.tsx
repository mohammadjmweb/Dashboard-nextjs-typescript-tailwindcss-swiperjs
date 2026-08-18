"use client";

import { useSelector } from "react-redux";
import {
  Bar,
  Line,
  Pie,
  Doughnut,
} from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Tooltip,
  Legend,
  Title,
} from "chart.js";

import type { RootState } from "@/redux/store";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Tooltip,
  Legend,
  Title
);

const ChartsPage: React.FC = () => {
  const isOpen = useSelector(
    (state: RootState) => state.sidebar.isOpen
  );

  /* =========================================
     Bar Chart
  ========================================= */

  const barData = {
    labels: [
      "2020",
      "2021",
      "2022",
      "2023",
      "2024",
      "2025",
    ],
    datasets: [
      {
        label: "USA",
        data: [18, 30, 55, 65, 60, 80],
        backgroundColor: "rgba(59, 130, 246, 0.7)",
        borderColor: "rgba(59, 130, 246, 1)",
        borderWidth: 1,
      },
      {
        label: "UK",
        data: [10, 35, 40, 60, 70, 55],
        backgroundColor: "rgba(34, 197, 94, 0.7)",
        borderColor: "rgba(34, 197, 94, 1)",
        borderWidth: 1,
      },
      {
        label: "AU",
        data: [15, 25, 45, 55, 65, 70],
        backgroundColor: "rgba(168, 85, 247, 0.7)",
        borderColor: "rgba(168, 85, 247, 1)",
        borderWidth: 1,
      },
    ],
  };

  /* =========================================
     Line Chart
  ========================================= */

  const lineData = {
    labels: [
      "2020",
      "2021",
      "2022",
      "2023",
      "2024",
      "2025",
    ],
    datasets: [
      {
        label: "Sales",
        data: [100, 130, 170, 125, 190, 185],
        borderWidth: 3,
        borderColor: "rgba(59, 130, 246, 1)",
        backgroundColor: "rgba(59, 130, 246, 0.15)",
        fill: true,
        tension: 0.4,
        pointRadius: 4,
      },
      {
        label: "Revenue",
        data: [20, 30, 52, 50, 70, 65],
        borderWidth: 3,
        borderColor: "rgba(34, 197, 94, 1)",
        backgroundColor: "rgba(34, 197, 94, 0.15)",
        fill: true,
        tension: 0.4,
        pointRadius: 4,
      },
    ],
  };

  /* =========================================
     Pie Chart
  ========================================= */

  const pieData = {
    labels: [
      "Italy",
      "France",
      "Spain",
      "USA",
      "Argentina",
    ],
    datasets: [
      {
        label: "Sales",
        data: [55, 50, 44, 24, 15],
        backgroundColor: [
          "rgba(239, 68, 68, 0.8)",
          "rgba(249, 115, 22, 0.8)",
          "rgba(234, 179, 8, 0.8)",
          "rgba(34, 197, 94, 0.8)",
          "rgba(59, 130, 246, 0.8)",
        ],
        borderWidth: 2,
        borderColor: "#111827",
        hoverOffset: 8,
      },
    ],
  };

  /* =========================================
     Doughnut Chart
  ========================================= */

  const doughnutData = {
    labels: [
      "Italy",
      "France",
      "Spain",
      "USA",
      "Argentina",
    ],
    datasets: [
      {
        label: "Revenue",
        data: [55, 50, 44, 24, 15],
        backgroundColor: [
          "rgba(239, 68, 68, 0.8)",
          "rgba(249, 115, 22, 0.8)",
          "rgba(234, 179, 8, 0.8)",
          "rgba(34, 197, 94, 0.8)",
          "rgba(59, 130, 246, 0.8)",
        ],
        borderWidth: 2,
        borderColor: "#111827",
        hoverOffset: 8,
      },
    ],
  };

  /* =========================================
     Common Options
  ========================================= */

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        labels: {
          color: "#9ca3af",
        },
      },
    },

    scales: {
      x: {
        grid: {
          color: "rgba(107, 114, 128, 0.25)",
        },
        ticks: {
          color: "#9ca3af",
        },
      },

      y: {
        grid: {
          color: "rgba(107, 114, 128, 0.25)",
        },
        ticks: {
          color: "#9ca3af",
        },
      },
    },
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        labels: {
          color: "#9ca3af",
        },
      },
    },

    scales: {
      x: {
        grid: {
          color: "rgba(107, 114, 128, 0.25)",
        },
        ticks: {
          color: "#9ca3af",
        },
      },

      y: {
        grid: {
          color: "rgba(107, 114, 128, 0.25)",
        },
        ticks: {
          color: "#9ca3af",
        },
      },
    },
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        position: "bottom" as const,

        labels: {
          color: "#9ca3af",
          padding: 20,
        },
      },
    },
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,

    cutout: "65%",

    plugins: {
      legend: {
        position: "bottom" as const,

        labels: {
          color: "#9ca3af",
          padding: 20,
        },
      },
    },
  };

  return (
    <main
      className={`
        min-h-screen
        bg-gray-100
        px-6
        py-6
        text-gray-900
        transition-all
        duration-300

        dark:bg-black
        dark:text-white

        ${isOpen ? "md:ml-56" : "md:ml-0"}
      `}
    >
      {/* =========================================
          Page Header
      ========================================= */}

      <div className="mb-6">
        <h1 className="text-3xl font-bold">
          Charts
        </h1>

        <p className="mt-1 text-gray-500 dark:text-gray-400">
          Analytics and statistics overview
        </p>
      </div>

      {/* =========================================
          Charts Grid
      ========================================= */}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

        {/* Bar Chart */}

        <div
          className="
            h-[420px]
            rounded-xl
            border-2
            border-gray-300
            bg-white
            p-4
            shadow-sm
            dark:border-gray-700
            dark:bg-gray-900
          "
        >
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              Worldwide Sales
            </h2>

            <button
              type="button"
              className="text-gray-500 transition hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
            >
              Show All
            </button>
          </div>

          <div className="h-[340px]">
            <Bar
              data={barData}
              options={barOptions}
            />
          </div>
        </div>

        {/* Line Chart */}

        <div
          className="
            h-[420px]
            rounded-xl
            border-2
            border-gray-300
            bg-white
            p-4
            shadow-sm
            dark:border-gray-700
            dark:bg-gray-900
          "
        >
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              Sales & Revenue
            </h2>

            <button
              type="button"
              className="text-gray-500 transition hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
            >
              Show All
            </button>
          </div>

          <div className="h-[340px]">
            <Line
              data={lineData}
              options={lineOptions}
            />
          </div>
        </div>

        {/* Pie Chart */}

        <div
          className="
            h-[520px]
            rounded-xl
            border-2
            border-gray-300
            bg-white
            p-4
            shadow-sm
            dark:border-gray-700
            dark:bg-gray-900
          "
        >
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              Sales By Country
            </h2>

            <button
              type="button"
              className="text-gray-500 transition hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
            >
              Show All
            </button>
          </div>

          <div className="h-[420px]">
            <Pie
              data={pieData}
              options={pieOptions}
            />
          </div>
        </div>

        {/* Doughnut Chart */}

        <div
          className="
            h-[520px]
            rounded-xl
            border-2
            border-gray-300
            bg-white
            p-4
            shadow-sm
            dark:border-gray-700
            dark:bg-gray-900
          "
        >
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              Revenue By Country
            </h2>

            <button
              type="button"
              className="text-gray-500 transition hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
            >
              Show All
            </button>
          </div>

          <div className="h-[420px]">
            <Doughnut
              data={doughnutData}
              options={doughnutOptions}
            />
          </div>
        </div>

      </div>
    </main>
  );
};

export default ChartsPage;