"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  Calendar,
  Filter,
  Download,
  BarChart3,
  PieChart,
  Activity,
  Users,
} from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

type DateFilter = "today" | "7days" | "30days" | "3months" | "12months" | "custom";
type ChartView = "revenue" | "bookings";
type SortKey = "vehicle" | "category" | "bookings" | "revenue" | "utilization";
type SortDir = "asc" | "desc";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const revenueData = [
  { month: "Jan", revenue: 52000, bookings: 18 },
  { month: "Feb", revenue: 48000, bookings: 16 },
  { month: "Mar", revenue: 67000, bookings: 24 },
  { month: "Apr", revenue: 74000, bookings: 28 },
  { month: "May", revenue: 81000, bookings: 31 },
  { month: "Jun", revenue: 95000, bookings: 36 },
  { month: "Jul", revenue: 102000, bookings: 40 },
  { month: "Aug", revenue: 98000, bookings: 38 },
  { month: "Sep", revenue: 72000, bookings: 27 },
  { month: "Oct", revenue: 61000, bookings: 22 },
  { month: "Nov", revenue: 53000, bookings: 19 },
  { month: "Dec", revenue: 44500, bookings: 16 },
];

const vehicleData = [
  { vehicle: "Range Rover Autobiography", category: "Luxury", bookings: 42, revenue: 168000, utilization: 89 },
  { vehicle: "Mercedes-AMG GT", category: "Sports", bookings: 35, revenue: 140000, utilization: 82 },
  { vehicle: "Lamborghini Huracán", category: "Supercar", bookings: 28, revenue: 168000, utilization: 76 },
  { vehicle: "BMW X7 xDrive", category: "SUV", bookings: 38, revenue: 114000, utilization: 85 },
  { vehicle: "Porsche 911 Carrera", category: "Sports", bookings: 31, revenue: 124000, utilization: 78 },
  { vehicle: "Toyota Land Cruiser", category: "SUV", bookings: 45, revenue: 90000, utilization: 91 },
  { vehicle: "Audi A8 L", category: "Luxury", bookings: 29, revenue: 87000, utilization: 64 },
  { vehicle: "Nissan Patrol Platinum", category: "SUV", bookings: 40, revenue: 80000, utilization: 87 },
];

const categoryData = [
  { name: "Luxury", percent: 35, amount: 296625, color: "from-emerald-500 to-emerald-700" },
  { name: "Sports", percent: 25, amount: 211875, color: "from-emerald-400 to-emerald-600" },
  { name: "SUV", percent: 20, amount: 169500, color: "from-emerald-600 to-emerald-800" },
  { name: "Supercar", percent: 12, amount: 101700, color: "from-emerald-300 to-emerald-500" },
  { name: "Economy", percent: 8, amount: 67800, color: "from-emerald-200 to-emerald-400" },
];

const statusData = [
  { name: "Pending", percent: 15, color: "bg-yellow-500" },
  { name: "Confirmed", percent: 25, color: "bg-blue-500" },
  { name: "Active", percent: 20, color: "bg-emerald-500" },
  { name: "Completed", percent: 35, color: "bg-emerald-700" },
  { name: "Cancelled", percent: 5, color: "bg-red-500" },
];

const customerGrowth = [
  { month: "Jul", count: 120 },
  { month: "Aug", count: 145 },
  { month: "Sep", count: 162 },
  { month: "Oct", count: 188 },
  { month: "Nov", count: 210 },
  { month: "Dec", count: 234 },
];

export default function AnalyticsPage() {
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === "dark";
  const [dateFilter, setDateFilter] = useState<DateFilter>("12months");
  const [customStart, setCustomStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");
  const [chartView, setChartView] = useState<ChartView>("revenue");
  const [sortKey, setSortKey] = useState<SortKey>("revenue");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  const sortedVehicles = [...vehicleData].sort((a, b) => {
    const modifier = sortDir === "asc" ? 1 : -1;
    switch (sortKey) {
      case "vehicle":
        return a.vehicle.localeCompare(b.vehicle) * modifier;
      case "category":
        return a.category.localeCompare(b.category) * modifier;
      case "bookings":
        return (a.bookings - b.bookings) * modifier;
      case "revenue":
        return (a.revenue - b.revenue) * modifier;
      case "utilization":
        return (a.utilization - b.utilization) * modifier;
      default:
        return 0;
    }
  });

  const maxRevenue = Math.max(...revenueData.map((d) => d.revenue));
  const maxBookings = Math.max(...revenueData.map((d) => d.bookings));
  const maxCustomerCount = Math.max(...customerGrowth.map((d) => d.count));

  const sortIndicator = (key: SortKey) => {
    if (sortKey !== key) return null;
    return sortDir === "asc" ? " ↑" : " ↓";
  };

  const filterButtons: { key: DateFilter; label: string }[] = [
    { key: "today", label: "Today" },
    { key: "7days", label: "Last 7 days" },
    { key: "30days", label: "Last 30 days" },
    { key: "3months", label: "Last 3 months" },
    { key: "12months", label: "Last 12 months" },
    { key: "custom", label: "Custom" },
  ];

  return (
    <div className={`min-h-screen p-6 lg:p-8 ${isDark ? "bg-[#0a0a0a] text-white" : "bg-gray-50 text-gray-900"}`}>
      <div className="max-w-[1400px] mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className={`text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>{t.admin.analyticsDashboard}</h1>
            <p className={`${isDark ? "text-gray-400" : "text-gray-600"} mt-1`}>{t.admin.performanceInsights}</p>
          </div>
          <button className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${isDark ? "bg-emerald-600 hover:bg-emerald-700 text-white" : "bg-emerald-600 hover:bg-emerald-700 text-white"}`}>
            <Download className="w-4 h-4" />
            {t.admin.exportReport}
          </button>
        </div>

        {/* Section 1: Date Range Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-[#111] rounded-xl p-6 border border-gray-800"
        >
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-emerald-500" />
            <h2 className={`text-lg font-semibold ${isDark ? "" : "text-gray-900"}`}>{t.admin.dateRange}</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {filterButtons.map((btn) => (
              <button
                key={btn.key}
                onClick={() => setDateFilter(btn.key)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                  dateFilter === btn.key
                    ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/20"
                    : "bg-[#1a1a1a] text-gray-400 hover:bg-[#222] hover:text-white"
                )}
              >
                {btn.label}
              </button>
            ))}
          </div>
          {dateFilter === "custom" && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="flex gap-4 mt-4 pt-4 border-t border-gray-800"
            >
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-400">Start:</span>
                <input
                  type="date"
                  value={customStart}
                  onChange={(e) => setCustomStart(e.target.value)}
                  className="bg-[#1a1a1a] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-400">End:</span>
                <input
                  type="date"
                  value={customEnd}
                  onChange={(e) => setCustomEnd(e.target.value)}
                  className="bg-[#1a1a1a] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Section 2: Key Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {[
            { label: "Total Revenue", value: formatPrice(847500), icon: TrendingUp, sub: "+12.5% from last period" },
            { label: "Average Booking Value", value: formatPrice(2478), icon: BarChart3, sub: "+8.3% from last period" },
            { label: "Occupancy Rate", value: "73%", icon: Activity, sub: "+5.2% from last period" },
            { label: "Customer Retention", value: "42%", icon: Users, sub: "+3.8% from last period" },
          ].map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.05 }}
              className="bg-[#111] rounded-xl p-6 border border-gray-800 hover:border-emerald-800/50 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-400">{metric.label}</span>
                <metric.icon className="w-5 h-5 text-emerald-500" />
              </div>
              <p className="text-3xl font-bold text-white">{metric.value}</p>
              <p className="text-xs text-emerald-500 mt-2">{metric.sub}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Section 3: Revenue Over Time */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="bg-[#111] rounded-xl p-6 border border-gray-800"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-emerald-500" />
              <h2 className="text-lg font-semibold">Revenue Over Time</h2>
            </div>
            <div className="flex bg-[#1a1a1a] rounded-lg p-1">
              <button
                onClick={() => setChartView("revenue")}
                className={cn(
                  "px-3 py-1.5 rounded-md text-sm font-medium transition-all",
                  chartView === "revenue" ? "bg-emerald-600 text-white" : "text-gray-400 hover:text-white"
                )}
              >
                Revenue
              </button>
              <button
                onClick={() => setChartView("bookings")}
                className={cn(
                  "px-3 py-1.5 rounded-md text-sm font-medium transition-all",
                  chartView === "bookings" ? "bg-emerald-600 text-white" : "text-gray-400 hover:text-white"
                )}
              >
                Bookings
              </button>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex flex-col justify-between text-xs text-gray-500 py-2 min-w-[70px]">
              {chartView === "revenue"
                ? ["100K", "80K", "60K", "40K", "20K", "0"].map((v) => (
                    <span key={v}>{v}</span>
                  ))
                : ["40", "32", "24", "16", "8", "0"].map((v) => (
                    <span key={v}>{v}</span>
                  ))}
            </div>
            <div className="flex-1 flex items-end gap-2 h-64 relative">
              {revenueData.map((d, i) => {
                const maxVal = chartView === "revenue" ? maxRevenue : maxBookings;
                const val = chartView === "revenue" ? d.revenue : d.bookings;
                const heightPercent = (val / maxVal) * 100;
                return (
                  <div key={d.month} className="flex-1 flex flex-col items-center gap-2 group">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${heightPercent}%` }}
                      transition={{ duration: 0.6, delay: 0.3 + i * 0.05, ease: "easeOut" }}
                      className="w-full rounded-t-md bg-gradient-to-t from-emerald-700 to-emerald-400 hover:from-emerald-600 hover:to-emerald-300 transition-colors relative cursor-pointer"
                      style={{ minHeight: 4 }}
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#222] border border-gray-700 rounded px-2 py-1 text-xs text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        {chartView === "revenue" ? formatPrice(val) : `${val} bookings`}
                      </div>
                    </motion.div>
                    <span className="text-xs text-gray-500">{d.month}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Section 4: Vehicle Utilization */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="bg-[#111] rounded-xl p-6 border border-gray-800"
        >
          <div className="flex items-center gap-2 mb-6">
            <PieChart className="w-5 h-5 text-emerald-500" />
            <h2 className="text-lg font-semibold">Vehicle Utilization</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-800">
                  {[
                    { key: "vehicle" as SortKey, label: "Vehicle" },
                    { key: "category" as SortKey, label: "Category" },
                    { key: "bookings" as SortKey, label: "Total Bookings" },
                    { key: "revenue" as SortKey, label: "Revenue" },
                    { key: "utilization" as SortKey, label: "Utilization %" },
                  ].map((col) => (
                    <th
                      key={col.key}
                      onClick={() => handleSort(col.key)}
                      className="text-left py-3 px-4 text-gray-400 font-medium cursor-pointer hover:text-white transition-colors select-none"
                    >
                      {col.label}
                      <span className="text-emerald-500">{sortIndicator(col.key)}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sortedVehicles.map((v, i) => (
                  <motion.tr
                    key={v.vehicle}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.4 + i * 0.03 }}
                    className="border-b border-gray-800/50 hover:bg-[#1a1a1a] transition-colors"
                  >
                    <td className="py-3 px-4 font-medium text-white">{v.vehicle}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 rounded-full text-xs bg-emerald-900/30 text-emerald-400 border border-emerald-800/50">
                        {v.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-300">{v.bookings}</td>
                    <td className="py-3 px-4 text-gray-300">{formatPrice(v.revenue)}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-2 bg-[#1a1a1a] rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${v.utilization}%` }}
                            transition={{ duration: 0.8, delay: 0.5 + i * 0.05 }}
                            className={cn(
                              "h-full rounded-full",
                              v.utilization >= 85
                                ? "bg-emerald-500"
                                : v.utilization >= 70
                                ? "bg-emerald-600"
                                : v.utilization >= 50
                                ? "bg-yellow-500"
                                : "bg-red-500"
                            )}
                          />
                        </div>
                        <span className="text-gray-300 text-xs w-8 text-right">{v.utilization}%</span>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Section 5: Revenue by Category */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.35 }}
          className="bg-[#111] rounded-xl p-6 border border-gray-800"
        >
          <div className="flex items-center gap-2 mb-6">
            <PieChart className="w-5 h-5 text-emerald-500" />
            <h2 className="text-lg font-semibold">Revenue by Category</h2>
          </div>
          <div className="space-y-5">
            {categoryData.map((cat, i) => (
              <div key={cat.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">{cat.name}</span>
                  <span className="text-sm text-gray-400">
                    {cat.percent}% — {formatPrice(cat.amount)}
                  </span>
                </div>
                <div className="h-4 bg-[#1a1a1a] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${cat.percent}%` }}
                    transition={{ duration: 0.8, delay: 0.4 + i * 0.1 }}
                    className={cn("h-full rounded-full bg-gradient-to-r", cat.color)}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Section 6: Booking Status Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="bg-[#111] rounded-xl p-6 border border-gray-800"
        >
          <div className="flex items-center gap-2 mb-6">
            <Activity className="w-5 h-5 text-emerald-500" />
            <h2 className="text-lg font-semibold">Booking Status Distribution</h2>
          </div>
          <div className="h-8 rounded-full overflow-hidden flex">
            {statusData.map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ width: 0 }}
                animate={{ width: `${s.percent}%` }}
                transition={{ duration: 0.6, delay: 0.5 + i * 0.08 }}
                className={cn("h-full", s.color)}
              />
            ))}
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4">
            {statusData.map((s) => (
              <div key={s.name} className="flex items-center gap-2">
                <div className={cn("w-3 h-3 rounded-full", s.color)} />
                <span className="text-sm text-gray-400">
                  {s.name}: {s.percent}%
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Section 7: Customer Growth */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.45 }}
          className="bg-[#111] rounded-xl p-6 border border-gray-800"
        >
          <div className="flex items-center gap-2 mb-6">
            <Users className="w-5 h-5 text-emerald-500" />
            <h2 className="text-lg font-semibold">Customer Growth</h2>
          </div>
          <div className="relative h-48">
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="border-t border-gray-800/50 w-full" />
              ))}
            </div>
            <svg className="w-full h-full" viewBox="0 0 600 192" preserveAspectRatio="none">
              <defs>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#059669" />
                  <stop offset="100%" stopColor="#34d399" />
                </linearGradient>
                <linearGradient id="areaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#059669" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#059669" stopOpacity="0" />
                </linearGradient>
              </defs>
              <motion.path
                d={`M ${customerGrowth
                  .map(
                    (d, i) =>
                      `${(i / (customerGrowth.length - 1)) * 560 + 20},${192 - (d.count / maxCustomerCount) * 172}`
                  )
                  .join(" L ")}`}
                fill="none"
                stroke="url(#lineGrad)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, delay: 0.6 }}
              />
              <motion.path
                d={`M ${customerGrowth
                  .map(
                    (d, i) =>
                      `${(i / (customerGrowth.length - 1)) * 560 + 20},${192 - (d.count / maxCustomerCount) * 172}`
                  )
                  .join(" L ")} L ${(560) + 20},192 L 20,192 Z`}
                fill="url(#areaGrad)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.2 }}
              />
            </svg>
            <div className="absolute inset-0 flex items-end justify-between px-5">
              {customerGrowth.map((d, i) => (
                <motion.div
                  key={d.month}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.8 + i * 0.1 }}
                  className="flex flex-col items-center group"
                >
                  <div
                    className="w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#111] relative z-10 group-hover:scale-150 transition-transform"
                    style={{
                      marginBottom: `${(d.count / maxCustomerCount) * 160 - 6}px`,
                    }}
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#222] border border-gray-700 rounded px-2 py-1 text-xs text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                      {d.count} customers
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="absolute bottom-0 left-0 right-0 flex justify-between px-5">
              {customerGrowth.map((d) => (
                <span key={d.month} className="text-xs text-gray-500">
                  {d.month}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
