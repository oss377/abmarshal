"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Search,
  Eye,
  Ban,
  CheckCircle,
  MoreHorizontal,
  ChevronDown,
  Users,
  Mail,
  Phone,
} from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";
import { Modal } from "@/components/ui/modal";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

type CustomerStatus = "Active" | "Disabled";

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  bookings: number;
  totalSpent: number;
  status: CustomerStatus;
  joinedDate: string;
  avatar: string;
  licenseNo: string;
  address: string;
  bookingHistory: {
    id: string;
    vehicle: string;
    dates: string;
    amount: number;
    status: string;
  }[];
}

const customers: Customer[] = [
  {
    id: "CUST-001",
    name: "Ahmed Al-Rashid",
    email: "ahmed.rashid@email.com",
    phone: "+971 50 123 4567",
    country: "UAE",
    bookings: 12,
    totalSpent: 67200,
    status: "Active",
    joinedDate: "2024-03-15",
    avatar: "AR",
    licenseNo: "DXB-2024-1847291",
    address: "Al Wasl Road, Dubai, UAE",
    bookingHistory: [
      { id: "BK-2847", vehicle: "BMW M4 Competition", dates: "Jan 12 – Jan 18", amount: 5600, status: "Active" },
      { id: "BK-2790", vehicle: "Mercedes GLE 53 AMG", dates: "Dec 20 – Dec 28", amount: 4800, status: "Completed" },
      { id: "BK-2734", vehicle: "Porsche 911 Carrera", dates: "Nov 15 – Nov 20", amount: 6200, status: "Completed" },
    ],
  },
  {
    id: "CUST-002",
    name: "Sarah Mitchell",
    email: "sarah.mitchell@email.com",
    phone: "+971 55 987 6543",
    country: "UK",
    bookings: 8,
    totalSpent: 41600,
    status: "Active",
    joinedDate: "2024-06-22",
    avatar: "SM",
    licenseNo: "INT-2024-9382741",
    address: "12 Park Lane, London, UK",
    bookingHistory: [
      { id: "BK-2846", vehicle: "Range Rover Vogue", dates: "Jan 10 – Jan 15", amount: 4200, status: "Confirmed" },
      { id: "BK-2801", vehicle: "Lamborghini Huracan", dates: "Dec 5 – Dec 8", amount: 9600, status: "Completed" },
    ],
  },
  {
    id: "CUST-003",
    name: "Omar Farooq",
    email: "omar.farooq@email.com",
    phone: "+971 56 456 7890",
    country: "Pakistan",
    bookings: 15,
    totalSpent: 89500,
    status: "Active",
    joinedDate: "2023-11-10",
    avatar: "OF",
    licenseNo: "DXB-2023-5738291",
    address: "JBR Walk, Dubai, UAE",
    bookingHistory: [
      { id: "BK-2845", vehicle: "Porsche 911 Carrera", dates: "Jan 8 – Jan 20", amount: 8400, status: "Active" },
      { id: "BK-2798", vehicle: "BMW X7", dates: "Dec 1 – Dec 7", amount: 3500, status: "Completed" },
    ],
  },
  {
    id: "CUST-004",
    name: "Layla Hassan",
    email: "layla.hassan@email.com",
    phone: "+971 52 321 0987",
    country: "Egypt",
    bookings: 6,
    totalSpent: 28900,
    status: "Active",
    joinedDate: "2024-08-05",
    avatar: "LH",
    licenseNo: "INT-2024-6473821",
    address: "6th October City, Cairo, Egypt",
    bookingHistory: [
      { id: "BK-2844", vehicle: "Range Rover Vogue", dates: "Jan 5 – Jan 10", amount: 3800, status: "Completed" },
      { id: "BK-2810", vehicle: "Audi A8 L", dates: "Dec 12 – Dec 16", amount: 2800, status: "Completed" },
    ],
  },
  {
    id: "CUST-005",
    name: "James Carter",
    email: "james.carter@email.com",
    phone: "+971 50 555 1234",
    country: "USA",
    bookings: 3,
    totalSpent: 22500,
    status: "Active",
    joinedDate: "2025-01-02",
    avatar: "JC",
    licenseNo: "INT-2025-1827364",
    address: "Miami Beach, FL, USA",
    bookingHistory: [
      { id: "BK-2843", vehicle: "Lamborghini Huracan", dates: "Jan 2 – Jan 6", amount: 12500, status: "Paid" },
    ],
  },
  {
    id: "CUST-006",
    name: "Fatima Al-Maktoum",
    email: "fatima.maktoum@email.com",
    phone: "+971 54 777 8899",
    country: "UAE",
    bookings: 22,
    totalSpent: 156800,
    status: "Active",
    joinedDate: "2023-05-18",
    avatar: "FM",
    licenseNo: "DXB-2023-2938471",
    address: "Palm Jumeirah, Dubai, UAE",
    bookingHistory: [
      { id: "BK-2830", vehicle: "Mercedes-AMG GT", dates: "Jan 1 – Jan 4", amount: 7200, status: "Completed" },
      { id: "BK-2800", vehicle: "BMW M4 Competition", dates: "Dec 18 – Dec 22", amount: 4400, status: "Completed" },
    ],
  },
  {
    id: "CUST-007",
    name: "Raj Patel",
    email: "raj.patel@email.com",
    phone: "+971 58 222 3344",
    country: "India",
    bookings: 1,
    totalSpent: 1800,
    status: "Disabled",
    joinedDate: "2025-06-14",
    avatar: "RP",
    licenseNo: "INT-2025-5847362",
    address: "Mumbai, Maharashtra, India",
    bookingHistory: [
      { id: "BK-2820", vehicle: "Toyota Land Cruiser", dates: "Dec 10 – Dec 12", amount: 1800, status: "Cancelled" },
    ],
  },
  {
    id: "CUST-008",
    name: "Yuki Tanaka",
    email: "yuki.tanaka@email.com",
    phone: "+971 52 111 2233",
    country: "Japan",
    bookings: 5,
    totalSpent: 34200,
    status: "Disabled",
    joinedDate: "2024-09-30",
    avatar: "YT",
    licenseNo: "INT-2024-7382910",
    address: "Shibuya, Tokyo, Japan",
    bookingHistory: [
      { id: "BK-2795", vehicle: "Porsche 911 Carrera", dates: "Nov 25 – Nov 30", amount: 6200, status: "Completed" },
    ],
  },
];

const ITEMS_PER_PAGE = 5;

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export default function CustomerManagementPage() {
  const { addToast } = useToast();
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === "dark";
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showDisableModal, setShowDisableModal] = useState(false);
  const [customerToToggle, setCustomerToToggle] = useState<Customer | null>(null);
  const [customerList, setCustomerList] = useState(customers);

  const filtered = customerList.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.phone.includes(searchQuery) ||
      c.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleViewProfile = (customer: Customer) => {
    setSelectedCustomer(customer);
    setShowProfileModal(true);
  };

  const handleToggleStatus = (customer: Customer) => {
    if (customer.status === "Active") {
      setCustomerToToggle(customer);
      setShowDisableModal(true);
    } else {
      setCustomerList((prev) =>
        prev.map((c) => (c.id === customer.id ? { ...c, status: "Active" as CustomerStatus } : c))
      );
      addToast(`${customer.name} account enabled successfully`);
    }
  };

  const confirmDisable = () => {
    if (!customerToToggle) return;
    setCustomerList((prev) =>
      prev.map((c) =>
        c.id === customerToToggle.id ? { ...c, status: "Disabled" as CustomerStatus } : c
      )
    );
    setShowDisableModal(false);
    setCustomerToToggle(null);
    addToast(`${customerToToggle.name} account has been disabled`, "error");
  };

  const handleSendEmail = (customer: Customer) => {
    addToast(`Email sent to ${customer.email}`);
  };

  const totalActive = customerList.filter((c) => c.status === "Active").length;
  const totalDisabled = customerList.filter((c) => c.status === "Disabled").length;

  return (
    <div className={`min-h-screen p-6 lg:p-8 ${isDark ? "bg-[#0a0a0a]" : "bg-gray-50"}`}>
      <div className="mx-auto max-w-[1600px] space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <div className="flex items-center gap-3">
              <Link
                href="/admin"
                className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
              >
                Admin
              </Link>
              <span className={`text-xs ${isDark ? "text-zinc-700" : "text-gray-300"}`}>/</span>
              <h1 className={`text-2xl font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>{t.admin.customerManagement}</h1>
            </div>
            <p className={`mt-1 text-sm ${isDark ? "text-zinc-500" : "text-gray-500"}`}>
              {t.admin.manageAccounts}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/admin"
              className={`rounded-lg border px-4 py-2 text-xs transition-colors hover:border-[#4B5320]/40 hover:text-white ${isDark ? "border-[#2a2a2a] bg-[#111] text-zinc-400" : "border-gray-200 bg-white text-gray-500"}`}
            >
              {t.admin.backToDashboard}
            </Link>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {[
            {
              label: "Total Customers",
              value: customerList.length.toLocaleString(),
              icon: Users,
              color: "text-purple-400",
              bgColor: "bg-purple-400/10",
            },
            {
              label: "Active",
              value: totalActive.toLocaleString(),
              icon: CheckCircle,
              color: "text-emerald-400",
              bgColor: "bg-emerald-400/10",
            },
            {
              label: "Disabled",
              value: totalDisabled.toLocaleString(),
              icon: Ban,
              color: "text-rose-400",
              bgColor: "bg-rose-400/10",
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                variants={item}
                className="rounded-xl border border-[#2a2a2a] bg-[#111] p-5"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-2xl font-bold text-white">{stat.value}</p>
                  </div>
                  <div
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-lg",
                      stat.bgColor
                    )}
                  >
                    <Icon className={cn("h-5 w-5", stat.color)} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              placeholder="Search customers by name, email, phone, or country..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full rounded-xl border border-[#2a2a2a] bg-[#111] py-3 pl-10 pr-4 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-[#4B5320]/60"
            />
          </div>
        </motion.div>

        {/* Table - Desktop */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="hidden rounded-xl border border-[#2a2a2a] bg-[#111] lg:block"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#2a2a2a]">
                  {["Customer", "Contact", "Country", "Bookings", "Total Spent", "Status", "Joined", "Actions"].map(
                    (h) => (
                      <th
                        key={h}
                        className="whitespace-nowrap px-5 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-zinc-600"
                      >
                        {h}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody>
                {paginated.map((c) => (
                  <tr
                    key={c.id}
                    className="border-b border-[#2a2a2a]/50 transition-colors hover:bg-[#0e0e0e]"
                  >
                    <td className="whitespace-nowrap px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#4B5320]/20 text-xs font-bold text-[#4B5320]">
                          {c.avatar}
                        </div>
                        <div>
                          <p className="text-xs font-medium text-white">{c.name}</p>
                          <p className="text-[10px] text-zinc-600">{c.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">
                      <div className="space-y-0.5">
                        <p className="flex items-center gap-1.5 text-xs text-zinc-300">
                          <Mail className="h-3 w-3 text-zinc-600" />
                          {c.email}
                        </p>
                        <p className="flex items-center gap-1.5 text-xs text-zinc-400">
                          <Phone className="h-3 w-3 text-zinc-600" />
                          {c.phone}
                        </p>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-xs text-zinc-400">
                      {c.country}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-xs font-medium text-white">
                      {c.bookings}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-xs font-medium text-white">
                      {formatPrice(c.totalSpent)}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-medium",
                          c.status === "Active"
                            ? "bg-emerald-400/10 text-emerald-400 border-emerald-400/20"
                            : "bg-rose-400/10 text-rose-400 border-rose-400/20"
                        )}
                      >
                        {c.status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-xs text-zinc-500">
                      {new Date(c.joinedDate).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleViewProfile(c)}
                          className="rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-[#1a1a1a] hover:text-emerald-400"
                          title="View Profile"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => handleToggleStatus(c)}
                          className={cn(
                            "rounded-md p-1.5 transition-colors",
                            c.status === "Active"
                              ? "text-zinc-500 hover:bg-rose-400/10 hover:text-rose-400"
                              : "text-zinc-500 hover:bg-emerald-400/10 hover:text-emerald-400"
                          )}
                          title={c.status === "Active" ? "Disable" : "Enable"}
                        >
                          {c.status === "Active" ? (
                            <Ban className="h-3.5 w-3.5" />
                          ) : (
                            <CheckCircle className="h-3.5 w-3.5" />
                          )}
                        </button>
                        <button
                          onClick={() => handleSendEmail(c)}
                          className="rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-[#1a1a1a] hover:text-sky-400"
                          title="Send Email"
                        >
                          <Mail className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-[#2a2a2a] px-5 py-4">
              <p className="text-xs text-zinc-500">
                Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1}–
                {Math.min(currentPage * ITEMS_PER_PAGE, filtered.length)} of{" "}
                {filtered.length} customers
              </p>
              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-lg text-xs font-medium transition-all",
                      currentPage === i + 1
                        ? "bg-[#4B5320] text-white"
                        : "text-zinc-500 hover:bg-[#1a1a1a] hover:text-zinc-300"
                    )}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* Cards - Mobile */}
        <div className="space-y-3 lg:hidden">
          {paginated.map((c) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-[#2a2a2a] bg-[#111] p-4"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#4B5320]/20 text-xs font-bold text-[#4B5320]">
                    {c.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{c.name}</p>
                    <p className="text-[10px] text-zinc-600">{c.id}</p>
                  </div>
                </div>
                <span
                  className={cn(
                    "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-medium",
                    c.status === "Active"
                      ? "bg-emerald-400/10 text-emerald-400 border-emerald-400/20"
                      : "bg-rose-400/10 text-rose-400 border-rose-400/20"
                  )}
                >
                  {c.status}
                </span>
              </div>
              <div className="mt-3 space-y-1.5 text-xs text-zinc-400">
                <p className="flex items-center gap-1.5">
                  <Mail className="h-3 w-3 text-zinc-600" /> {c.email}
                </p>
                <p className="flex items-center gap-1.5">
                  <Phone className="h-3 w-3 text-zinc-600" /> {c.phone}
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-[#2a2a2a] pt-3">
                <div className="flex gap-4">
                  <div>
                    <p className="text-[10px] text-zinc-600">Bookings</p>
                    <p className="text-xs font-medium text-white">{c.bookings}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-600">Spent</p>
                    <p className="text-xs font-medium text-white">{formatPrice(c.totalSpent)}</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => handleViewProfile(c)}
                    className="rounded-md p-1.5 text-zinc-500 hover:text-emerald-400"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleToggleStatus(c)}
                    className={cn(
                      "rounded-md p-1.5",
                      c.status === "Active" ? "text-zinc-500 hover:text-rose-400" : "text-zinc-500 hover:text-emerald-400"
                    )}
                  >
                    {c.status === "Active" ? <Ban className="h-4 w-4" /> : <CheckCircle className="h-4 w-4" />}
                  </button>
                  <button
                    onClick={() => handleSendEmail(c)}
                    className="rounded-md p-1.5 text-zinc-500 hover:text-sky-400"
                  >
                    <Mail className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-1 lg:hidden">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-lg text-xs font-medium transition-all",
                  currentPage === i + 1
                    ? "bg-[#4B5320] text-white"
                    : "text-zinc-500 hover:bg-[#1a1a1a] hover:text-zinc-300"
                )}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}

        {/* Profile Modal */}
        <Modal
          isOpen={showProfileModal}
          onClose={() => setShowProfileModal(false)}
          title="Customer Profile"
          size="lg"
        >
          {selectedCustomer && (
            <div className="space-y-6">
              {/* Profile Header */}
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#4B5320]/20 text-lg font-bold text-[#4B5320]">
                  {selectedCustomer.avatar}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{selectedCustomer.name}</h3>
                  <p className="text-xs text-zinc-500">{selectedCustomer.id}</p>
                </div>
                <span
                  className={cn(
                    "ml-auto inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium",
                    selectedCustomer.status === "Active"
                      ? "bg-emerald-400/10 text-emerald-400 border-emerald-400/20"
                      : "bg-rose-400/10 text-rose-400 border-rose-400/20"
                  )}
                >
                  {selectedCustomer.status}
                </span>
              </div>

              {/* Info Grid */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-4 space-y-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-600">
                    Contact Information
                  </p>
                  <div className="space-y-2">
                    <p className="flex items-center gap-2 text-xs text-zinc-300">
                      <Mail className="h-3.5 w-3.5 text-zinc-600" />
                      {selectedCustomer.email}
                    </p>
                    <p className="flex items-center gap-2 text-xs text-zinc-300">
                      <Phone className="h-3.5 w-3.5 text-zinc-600" />
                      {selectedCustomer.phone}
                    </p>
                    <p className="flex items-center gap-2 text-xs text-zinc-300">
                      <Users className="h-3.5 w-3.5 text-zinc-600" />
                      {selectedCustomer.country}
                    </p>
                  </div>
                </div>
                <div className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-4 space-y-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-600">
                    Account Details
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-zinc-500">License No.</span>
                      <span className="text-xs text-zinc-300">{selectedCustomer.licenseNo}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-zinc-500">Address</span>
                      <span className="text-xs text-zinc-300 text-right max-w-[180px]">{selectedCustomer.address}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-zinc-500">Joined</span>
                      <span className="text-xs text-zinc-300">
                        {new Date(selectedCustomer.joinedDate).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Summary Stats */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-4 text-center">
                  <p className="text-2xl font-bold text-white">{selectedCustomer.bookings}</p>
                  <p className="text-[10px] text-zinc-500 mt-1">Total Bookings</p>
                </div>
                <div className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-4 text-center">
                  <p className="text-2xl font-bold text-white">{formatPrice(selectedCustomer.totalSpent)}</p>
                  <p className="text-[10px] text-zinc-500 mt-1">Total Spent</p>
                </div>
              </div>

              {/* Booking History */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-600 mb-3">
                  Recent Booking History
                </h4>
                <div className="rounded-lg border border-[#2a2a2a] overflow-hidden">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-[#2a2a2a] bg-[#0a0a0a]">
                        <th className="px-4 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-zinc-600">
                          Booking
                        </th>
                        <th className="px-4 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-zinc-600">
                          Vehicle
                        </th>
                        <th className="px-4 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-zinc-600">
                          Dates
                        </th>
                        <th className="px-4 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-zinc-600">
                          Amount
                        </th>
                        <th className="px-4 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-zinc-600">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedCustomer.bookingHistory.map((b) => (
                        <tr
                          key={b.id}
                          className="border-b border-[#2a2a2a]/50 last:border-0"
                        >
                          <td className="px-4 py-3 text-xs font-mono text-[#D4A843]">
                            {b.id}
                          </td>
                          <td className="px-4 py-3 text-xs text-zinc-300">{b.vehicle}</td>
                          <td className="px-4 py-3 text-xs text-zinc-500">{b.dates}</td>
                          <td className="px-4 py-3 text-xs font-medium text-white">
                            {formatPrice(b.amount)}
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={cn(
                                "inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium",
                                b.status === "Active"
                                  ? "bg-sky-400/10 text-sky-400 border-sky-400/20"
                                  : b.status === "Completed" || b.status === "Paid"
                                    ? "bg-emerald-400/10 text-emerald-400 border-emerald-400/20"
                                    : b.status === "Confirmed"
                                      ? "bg-purple-400/10 text-purple-400 border-purple-400/20"
                                      : "bg-rose-400/10 text-rose-400 border-rose-400/20"
                              )}
                            >
                              {b.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-2 border-t border-[#2a2a2a] pt-4">
                <button
                  onClick={() => {
                    handleSendEmail(selectedCustomer);
                    setShowProfileModal(false);
                  }}
                  className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-4 py-2 text-xs text-zinc-400 transition-colors hover:border-[#4B5320]/40 hover:text-white"
                >
                  Send Email
                </button>
                <button
                  onClick={() => {
                    setShowProfileModal(false);
                    handleToggleStatus(selectedCustomer);
                  }}
                  className={cn(
                    "rounded-lg px-4 py-2 text-xs font-medium transition-colors",
                    selectedCustomer.status === "Active"
                      ? "bg-rose-400/10 text-rose-400 hover:bg-rose-400/20"
                      : "bg-emerald-400/10 text-emerald-400 hover:bg-emerald-400/20"
                  )}
                >
                  {selectedCustomer.status === "Active" ? "Disable Account" : "Enable Account"}
                </button>
              </div>
            </div>
          )}
        </Modal>

        {/* Disable Confirmation Modal */}
        <Modal
          isOpen={showDisableModal}
          onClose={() => {
            setShowDisableModal(false);
            setCustomerToToggle(null);
          }}
          title="Disable Account"
          size="sm"
        >
          {customerToToggle && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 rounded-lg border border-rose-400/20 bg-rose-400/5 p-4">
                <Ban className="h-5 w-5 text-rose-400 flex-shrink-0" />
                <p className="text-xs text-zinc-300">
                  Are you sure you want to disable the account for{" "}
                  <span className="font-semibold text-white">{customerToToggle.name}</span>?
                  They will no longer be able to make bookings.
                </p>
              </div>
              <div className="flex items-center justify-end gap-2">
                <button
                  onClick={() => {
                    setShowDisableModal(false);
                    setCustomerToToggle(null);
                  }}
                  className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-4 py-2 text-xs text-zinc-400 transition-colors hover:text-white"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDisable}
                  className="rounded-lg bg-rose-500/20 px-4 py-2 text-xs font-medium text-rose-400 transition-colors hover:bg-rose-500/30"
                >
                  Disable Account
                </button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
}
