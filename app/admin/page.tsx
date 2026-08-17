"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  CalendarCheck,
  Users,
  Car,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
} from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

const revenueData = [
  { month: "Jan", value: 45000 },
  { month: "Feb", value: 62000 },
  { month: "Mar", value: 58000 },
  { month: "Apr", value: 71000 },
  { month: "May", value: 83000 },
  { month: "Jun", value: 76000 },
  { month: "Jul", value: 92000 },
  { month: "Aug", value: 88000 },
  { month: "Sep", value: 95000 },
  { month: "Oct", value: 79000 },
  { month: "Nov", value: 102000 },
  { month: "Dec", value: 847500 / 12 },
];

const recentBookings = [
  {
    id: "BK-2847",
    customer: "Ahmed Al-Rashid",
    vehicle: "BMW M4 Competition",
    dates: "Jan 12 – Jan 18, 2026",
    amount: 5600,
    status: "Confirmed",
  },
  {
    id: "BK-2846",
    customer: "Sarah Mitchell",
    vehicle: "Mercedes GLE 53 AMG",
    dates: "Jan 10 – Jan 15, 2026",
    amount: 4200,
    status: "Pending",
  },
  {
    id: "BK-2845",
    customer: "Omar Farooq",
    vehicle: "Porsche 911 Carrera",
    dates: "Jan 8 – Jan 20, 2026",
    amount: 8400,
    status: "Active",
  },
  {
    id: "BK-2844",
    customer: "Layla Hassan",
    vehicle: "Range Rover Vogue",
    dates: "Jan 5 – Jan 10, 2026",
    amount: 3800,
    status: "Completed",
  },
  {
    id: "BK-2843",
    customer: "James Carter",
    vehicle: "Lamborghini Huracan",
    dates: "Jan 2 – Jan 6, 2026",
    amount: 12500,
    status: "Paid",
  },
];

const statusStyles: Record<string, string> = {
  Confirmed: "bg-emerald-400/10 text-emerald-400 border-emerald-400/20",
  Pending: "bg-amber-400/10 text-amber-400 border-amber-400/20",
  Active: "bg-sky-400/10 text-sky-400 border-sky-400/20",
  Completed: "bg-zinc-400/10 text-zinc-400 border-zinc-400/20",
  Paid: "bg-purple-400/10 text-purple-400 border-purple-400/20",
};

const topVehicles = [
  { name: "BMW M4 Competition", bookings: 45 },
  { name: "Mercedes GLE 53", bookings: 38 },
  { name: "Porsche 911 Carrera", bookings: 34 },
  { name: "Lamborghini Huracan", bookings: 28 },
  { name: "Range Rover Vogue", bookings: 25 },
];

const recentActivities = [
  {
    icon: CalendarCheck,
    color: "text-emerald-400",
    bgColor: "bg-emerald-400/10",
    description: "New booking: BMW M4 booked by Ahmed",
    timestamp: "2 min ago",
  },
  {
    icon: DollarSign,
    color: "text-sky-400",
    bgColor: "bg-sky-400/10",
    description: "Payment received: AED 5,600",
    timestamp: "18 min ago",
  },
  {
    icon: Car,
    color: "text-purple-400",
    bgColor: "bg-purple-400/10",
    description: "Booking completed: Mercedes GLE returned",
    timestamp: "1 hr ago",
  },
  {
    icon: Users,
    color: "text-amber-400",
    bgColor: "bg-amber-400/10",
    description: "New customer registered: Sarah",
    timestamp: "3 hrs ago",
  },
  {
    icon: TrendingUp,
    color: "text-rose-400",
    bgColor: "bg-rose-400/10",
    description: "Review submitted: 5 stars for Porsche 911",
    timestamp: "5 hrs ago",
  },
  {
    icon: Clock,
    color: "text-zinc-400",
    bgColor: "bg-zinc-400/10",
    description: "Booking cancelled: Toyota Land Cruiser",
    timestamp: "8 hrs ago",
  },
];

const periods = ["7D", "30D", "90D", "12M"] as const;

function AnimatedCounter({
  value,
  format,
}: {
  value: number;
  format: "price" | "number";
}) {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {format === "price" ? formatPrice(value) : value.toLocaleString()}
    </motion.span>
  );
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariant = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function AdminDashboardPage() {
  const [activePeriod, setActivePeriod] = useState<string>("12M");
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === "dark";

  const overviewStats = [
    {
      label: t.admin.totalRevenue,
      value: 847500,
      format: "price" as const,
      change: 12.5,
      trend: "up" as const,
      icon: DollarSign,
      color: "text-emerald-400",
      bgColor: "bg-emerald-400/10",
      barColor: "bg-emerald-400",
    },
    {
      label: t.admin.totalBookings,
      value: 342,
      format: "number" as const,
      change: 8.3,
      trend: "up" as const,
      icon: CalendarCheck,
      color: "text-sky-400",
      bgColor: "bg-sky-400/10",
      barColor: "bg-sky-400",
    },
    {
      label: t.admin.activeRentals,
      value: 18,
      format: "number" as const,
      change: 2.1,
      trend: "down" as const,
      icon: Car,
      color: "text-amber-400",
      bgColor: "bg-amber-400/10",
      barColor: "bg-amber-400",
    },
    {
      label: t.admin.totalCustomers,
      value: 1247,
      format: "number" as const,
      change: 15.2,
      trend: "up" as const,
      icon: Users,
      color: "text-purple-400",
      bgColor: "bg-purple-400/10",
      barColor: "bg-purple-400",
    },
  ];

  const maxRevenue = Math.max(...revenueData.map((d) => d.value));

  return (
    <div className={`min-h-screen p-6 lg:p-8 ${isDark ? "bg-[#0a0a0a]" : "bg-gray-50"}`}>
      <div className="mx-auto max-w-[1600px] space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-end justify-between"
        >
          <div>
            <h1 className={`text-2xl font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>{t.admin.dashboard}</h1>
            <p className={`mt-1 text-sm ${isDark ? "text-zinc-500" : "text-gray-500"}`}>
              {t.admin.overview}
            </p>
          </div>
          <p className={`text-xs ${isDark ? "text-zinc-600" : "text-gray-400"}`}>
            {t.admin.lastUpdated}: {new Date().toLocaleDateString("en-AE")}
          </p>
        </motion.div>

        {/* Overview Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {overviewStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                variants={itemVariant}
                className={`group relative overflow-hidden rounded-xl border p-5 transition-colors hover:border-[#4B5320]/40 ${isDark ? "border-[#2a2a2a] bg-[#111]" : "border-gray-200 bg-white"}`}
              >
                <div className="flex items-start justify-between">
                  <div
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-lg",
                      stat.bgColor,
                    )}
                  >
                    <Icon className={cn("h-5 w-5", stat.color)} />
                  </div>
                  <button className={`rounded-md p-1 transition-colors ${isDark ? "text-zinc-600 hover:bg-[#1a1a1a] hover:text-zinc-400" : "text-gray-400 hover:bg-gray-100 hover:text-gray-600"}`}>
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-4">
                  <p className={`text-xs font-medium uppercase tracking-wider ${isDark ? "text-zinc-500" : "text-gray-500"}`}>
                    {stat.label}
                  </p>
                  <p className={`mt-1 text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
                    <AnimatedCounter
                      value={stat.value}
                      format={stat.format}
                    />
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <div
                    className={cn(
                      "flex items-center gap-1 text-xs font-medium",
                      stat.trend === "up"
                        ? "text-emerald-400"
                        : "text-rose-400",
                    )}
                  >
                    {stat.trend === "up" ? (
                      <ArrowUpRight className="h-3 w-3" />
                    ) : (
                      <ArrowDownRight className="h-3 w-3" />
                    )}
                    {stat.change}%
                  </div>
                  <span className={`text-[10px] ${isDark ? "text-zinc-600" : "text-gray-400"}`}>
                    {t.admin.vsLastMonth}
                  </span>
                </div>

                {/* Mini sparkline bar */}
                <div className="mt-4 flex items-end gap-[3px]">
                  {Array.from({ length: 12 }).map((_, i) => {
                    const h =
                      stat.trend === "up"
                        ? 12 + (i / 11) * 14 + Math.random() * 6
                        : 26 - (i / 11) * 10 + Math.random() * 6;
                    return (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: h }}
                        transition={{
                          duration: 0.4,
                          delay: i * 0.03,
                          ease: "easeOut",
                        }}
                        className={cn(
                          "w-full rounded-sm opacity-60",
                          stat.barColor,
                        )}
                      />
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Revenue Chart + Sidebar */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_380px]">
          {/* Revenue Chart */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className={`rounded-xl border p-6 ${isDark ? "border-[#2a2a2a] bg-[#111]" : "border-gray-200 bg-white"}`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className={`text-base font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>
                  {t.admin.revenueOverview}
                </h2>
                <p className={`mt-0.5 text-xs ${isDark ? "text-zinc-500" : "text-gray-500"}`}>
                  {t.admin.monthlyBreakdown}
                </p>
              </div>
              <div className={`flex gap-1 rounded-lg border p-1 ${isDark ? "border-[#2a2a2a] bg-[#0a0a0a]" : "border-gray-200 bg-gray-50"}`}>
                {periods.map((p) => (
                  <button
                    key={p}
                    onClick={() => setActivePeriod(p)}
                    className={cn(
                      "rounded-md px-3 py-1.5 text-xs font-medium transition-all",
                      activePeriod === p
                        ? "bg-[#4B5320] text-white"
                        : isDark ? "text-zinc-500 hover:text-zinc-300" : "text-gray-500 hover:text-gray-700",
                    )}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Chart Area */}
            <div className="mt-6 grid h-[300px] grid-cols-[50px_1fr] gap-2">
              {/* Y-axis labels */}
              <div className="flex flex-col justify-between py-1 text-right">
                {[100, 80, 60, 40, 20, 0].map((v) => (
                  <span
                    key={v}
                    className={`text-[10px] ${isDark ? "text-zinc-600" : "text-gray-400"}`}
                  >
                    {v}K
                  </span>
                ))}
              </div>

              {/* Bars */}
              <div className="relative">
                {/* Horizontal grid lines */}
                <div className="absolute inset-0 flex flex-col justify-between">
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className={`border-t ${isDark ? "border-[#2a2a2a]/50" : "border-gray-200/50"}`}
                    />
                  ))}
                </div>

                <div className="relative flex h-full items-end gap-2 pt-2">
                  {revenueData.map((d, i) => {
                    const heightPct = (d.value / maxRevenue) * 100;
                    return (
                      <div
                        key={d.month}
                        className="flex flex-1 flex-col items-center gap-2"
                      >
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${heightPct}%` }}
                          transition={{
                            duration: 0.6,
                            delay: i * 0.04,
                            ease: "easeOut",
                          }}
                          className="w-full rounded-t-sm"
                          style={{
                            background:
                              "linear-gradient(to top, #4B5320, #5a6828)",
                          }}
                        />
                        <span className={`text-[10px] ${isDark ? "text-zinc-600" : "text-gray-400"}`}>
                          {d.month}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Sidebar: Top Vehicles + Activity */}
          <div className="space-y-4">
            {/* Top Vehicles */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className={`rounded-xl border p-5 ${isDark ? "border-[#2a2a2a] bg-[#111]" : "border-gray-200 bg-white"}`}
            >
              <div className="flex items-center justify-between">
                <h2 className={`text-sm font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>
                  {t.admin.topVehicles}
                </h2>
                <span className={`text-[10px] ${isDark ? "text-zinc-600" : "text-gray-400"}`}>{t.admin.byBookings}</span>
              </div>

              <div className="mt-4 space-y-4">
                {topVehicles.map((v, i) => (
                  <div key={v.name}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="flex h-6 w-6 items-center justify-center rounded bg-[#4B5320]/20 text-[10px] font-bold text-[#4B5320]">
                          {i + 1}
                        </span>
                        <span className={`text-xs ${isDark ? "text-zinc-300" : "text-gray-700"}`}>
                          {v.name}
                        </span>
                      </div>
                      <span className={`text-xs font-medium ${isDark ? "text-zinc-500" : "text-gray-500"}`}>
                        {v.bookings}
                      </span>
                    </div>
                    <div className={`mt-2 h-1.5 overflow-hidden rounded-full ${isDark ? "bg-[#2a2a2a]" : "bg-gray-200"}`}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{
                          width: `${(v.bookings / topVehicles[0].bookings) * 100}%`,
                        }}
                        transition={{
                          duration: 0.6,
                          delay: 0.5 + i * 0.08,
                        }}
                        className="h-full rounded-full"
                        style={{
                          background:
                            i === 0
                              ? "linear-gradient(90deg, #D4A843, #D4A843)"
                              : "linear-gradient(90deg, #4B5320, #5a6828)",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className={`rounded-xl border p-5 ${isDark ? "border-[#2a2a2a] bg-[#111]" : "border-gray-200 bg-white"}`}
            >
              <h2 className={`text-sm font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>
                {t.admin.recentActivity}
              </h2>

              <div className="mt-4 space-y-4">
                {recentActivities.map((a, i) => {
                  const Icon = a.icon;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.6 + i * 0.05 }}
                      className="flex gap-3"
                    >
                      <div
                        className={cn(
                          "mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg",
                          a.bgColor,
                        )}
                      >
                        <Icon className={cn("h-3.5 w-3.5", a.color)} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className={`truncate text-xs ${isDark ? "text-zinc-300" : "text-gray-700"}`}>
                          {a.description}
                        </p>
                        <p className={`mt-0.5 text-[10px] ${isDark ? "text-zinc-600" : "text-gray-400"}`}>
                          {a.timestamp}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Recent Bookings Table */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.6 }}
          className={`rounded-xl border ${isDark ? "border-[#2a2a2a] bg-[#111]" : "border-gray-200 bg-white"}`}
        >
          <div className={`flex items-center justify-between border-b px-6 py-4 ${isDark ? "border-[#2a2a2a]" : "border-gray-200"}`}>
            <div>
              <h2 className={`text-sm font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>
                {t.admin.recentBookings}
              </h2>
              <p className={`mt-0.5 text-xs ${isDark ? "text-zinc-500" : "text-gray-500"}`}>
                {t.admin.latestTransactions}
              </p>
            </div>
            <button className={`rounded-lg border px-3 py-1.5 text-xs transition-colors hover:border-[#4B5320]/40 hover:text-white ${isDark ? "border-[#2a2a2a] bg-[#0a0a0a] text-zinc-400" : "border-gray-200 bg-gray-50 text-gray-500"}`}>
              {t.admin.viewAll}
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className={`border-b ${isDark ? "border-[#2a2a2a]" : "border-gray-200"}`}>
                  {[
                    t.admin.bookingId,
                    t.admin.customer,
                    t.admin.vehicle,
                    t.admin.dates,
                    t.admin.amount,
                    t.admin.status,
                    "",
                  ].map((h) => (
                    <th
                      key={h}
                      className={`px-6 py-3 text-left text-[10px] font-semibold uppercase tracking-wider ${isDark ? "text-zinc-600" : "text-gray-400"}`}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentBookings.map((b) => (
                  <tr
                    key={b.id}
                    className={`border-b transition-colors ${isDark ? "border-[#2a2a2a]/50 hover:bg-[#0e0e0e]" : "border-gray-100 hover:bg-gray-50"}`}
                  >
                    <td className={`whitespace-nowrap px-6 py-4 text-xs font-mono ${isDark ? "text-[#D4A843]" : "text-[#8B7A2E]"}`}>
                      {b.id}
                    </td>
                    <td className={`whitespace-nowrap px-6 py-4 text-xs ${isDark ? "text-zinc-300" : "text-gray-700"}`}>
                      {b.customer}
                    </td>
                    <td className={`whitespace-nowrap px-6 py-4 text-xs ${isDark ? "text-zinc-400" : "text-gray-600"}`}>
                      {b.vehicle}
                    </td>
                    <td className={`whitespace-nowrap px-6 py-4 text-xs ${isDark ? "text-zinc-500" : "text-gray-500"}`}>
                      {b.dates}
                    </td>
                    <td className={`whitespace-nowrap px-6 py-4 text-xs font-medium ${isDark ? "text-white" : "text-gray-900"}`}>
                      {formatPrice(b.amount)}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-medium",
                          statusStyles[b.status],
                        )}
                      >
                        {b.status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <button className={`rounded-md border px-3 py-1 text-[10px] transition-colors hover:border-[#4B5320]/40 hover:text-white ${isDark ? "border-[#2a2a2a] bg-[#0a0a0a] text-zinc-400" : "border-gray-200 bg-gray-50 text-gray-500"}`}>
                        {t.admin.view}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
