// "use client";

// import {
//   Chart as ChartJS,
//   RadialLinearScale,
//   PointElement,
//   LineElement,
//   Filler,
//   Tooltip,
//   Legend,
// } from "chart.js";

// import { Radar } from "react-chartjs-2";

// // Register required components
// ChartJS.register(
//   RadialLinearScale,
//   PointElement,
//   LineElement,
//   Filler,
//   Tooltip,
//   Legend
// );

// export default function BalanceRadarChart() {
//   const data = {
//     labels: [
//       "Airtime",
//       "Transfers",
//       "Bills",
//       "Savings",
//       "Withdrawals",
//       "Deposits",
//     ],
//     datasets: [
//       {
//         label: "Spending Pattern (₦)",
//         data: [8000, 15000, 6000, 12000, 5000, 20000],
//         backgroundColor: "rgba(164, 1, 245, 0.25)",
//         borderColor: "#a401f5",
//         pointBackgroundColor: "#a401f5",
//         borderWidth: 2,
//       },
//     ],
//   };

//   const options = {
//     responsive: true,
//     scales: {
//       r: {
//         angleLines: { color: "rgba(255,255,255,0.1)" },
//         grid: { color: "rgba(255,255,255,0.1)" },
//         pointLabels: {
//           color: "#ddd",
//           font: { size: 12 },
//         },
//         ticks: {
//           backdropColor: "transparent",
//           color: "#999",
//         },
//       },
//     },
//     plugins: {
//       legend: {
//         labels: {
//           color: "#fff",
//         },
//       },
//     },
//   };

//   return <Radar data={data} options={options} />;
// }

"use client";

import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

// Register chart components
ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

export default function CoolBarChart() {
  const data = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Weekly Spending (₦)",
        data: [12000, 9000, 15000, 8000, 20000, 17000, 11000],
        backgroundColor: "rgba(164, 1, 245, 0.6)",
        borderRadius: 12,
        borderSkipped: false,
        hoverBackgroundColor: "#a401f5",
      },
    ],
  };

  const options = {
    responsive: true,
    animation: {
      duration: 1200,
      easing: "easeOutQuart",
    },
    plugins: {
      legend: {
        labels: {
          color: "#ddd",
          font: { size: 13 },
        },
      },
      tooltip: {
        backgroundColor: "#1f133a",
        titleColor: "#fff",
        bodyColor: "#ccc",
        padding: 12,
        cornerRadius: 10,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#aaa" },
      },
      y: {
        grid: {
          color: "rgba(255,255,255,0.08)",
        },
        ticks: {
          color: "#aaa",
          callback: (value) => `₦${value / 1000}k`,
        },
      },
    },
  };

  return <Bar data={data} options={options} />;
}
