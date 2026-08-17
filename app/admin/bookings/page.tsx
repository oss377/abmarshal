"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Filter,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  DollarSign,
  MoreHorizontal,
  ChevronDown,
  Calendar,
  ArrowUpDown,
  Loader2,
} from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";
import { Modal } from "@/components/ui/modal";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";
import { Badge } from "@/components/ui/badge";
import { BOOKING_STATUS_COLORS } from "@/lib/constants";

type BookingStatus =
  | "PENDING"
  | "CONFIRMED"
  | "PAYMENT_PENDING"
  | "PAID"
  | "ACTIVE"
  | "COMPLETED"
  | "CANCELLED"
  | "REJECTED";

interface Booking {
  id: string;
  customer: {
    name: string;
    email: string;
    phone: string;
    licenseNo: string;
  };
  vehicle: {
    name: string;
    category: string;
    plateNo: string;
    dailyRate: number;
  };
  pickupDate: string;
  returnDate: string;
  pickupLocation: string;
  returnLocation: string;
  duration: number;
  basePrice: number;
  insuranceFee: number;
  deliveryFee: number;
  totalAmount: number;
  paymentStatus: "Paid" | "Pending" | "Refunded";
  status: BookingStatus;
  createdAt: string;
  notes: string;
}

const mockBookings: Booking[] = [
  {
    id: "LCR-2026-001",
    customer: {
      name: "Ahmed Al Maktoum",
      email: "ahmed.maktoum@email.com",
      phone: "+971 50 111 2233",
      licenseNo: "DXB-7842019",
    },
    vehicle: {
      name: "BMW M4 Competition",
      category: "Sports",
      plateNo: "A 12345",
      dailyRate: 800,
    },
    pickupDate: "2026-06-15",
    returnDate: "2026-06-18",
    pickupLocation: "Dubai Marina",
    returnLocation: "Dubai Marina",
    duration: 3,
    basePrice: 2400,
    insuranceFee: 150,
    deliveryFee: 0,
    totalAmount: 2400,
    paymentStatus: "Paid",
    status: "CONFIRMED",
    createdAt: "2026-06-10",
    notes: "VIP customer. Prefers dark-colored vehicles.",
  },
  {
    id: "LCR-2026-002",
    customer: {
      name: "Sarah Johnson",
      email: "sarah.j@email.com",
      phone: "+971 55 222 3344",
      licenseNo: "DXB-5678901",
    },
    vehicle: {
      name: "Mercedes GLE 53 AMG",
      category: "SUV",
      plateNo: "B 67890",
      dailyRate: 1050,
    },
    pickupDate: "2026-06-14",
    returnDate: "2026-06-21",
    pickupLocation: "Dubai Airport (DXB)",
    returnLocation: "Dubai Marina",
    duration: 7,
    basePrice: 7350,
    insuranceFee: 350,
    deliveryFee: 200,
    totalAmount: 7350,
    paymentStatus: "Paid",
    status: "ACTIVE",
    createdAt: "2026-06-08",
    notes: "Airport pickup arranged.",
  },
  {
    id: "LCR-2026-003",
    customer: {
      name: "Mohammed Hassan",
      email: "m.hassan@email.com",
      phone: "+971 56 333 4455",
      licenseNo: "DXB-3456789",
    },
    vehicle: {
      name: "Porsche 911 Carrera",
      category: "Sports",
      plateNo: "C 11223",
      dailyRate: 1800,
    },
    pickupDate: "2026-06-20",
    returnDate: "2026-06-22",
    pickupLocation: "Downtown Dubai",
    returnLocation: "Downtown Dubai",
    duration: 2,
    basePrice: 3600,
    insuranceFee: 200,
    deliveryFee: 0,
    totalAmount: 3600,
    paymentStatus: "Pending",
    status: "PENDING",
    createdAt: "2026-06-16",
    notes: "",
  },
  {
    id: "LCR-2026-004",
    customer: {
      name: "Fatima Al Zahra",
      email: "fatima.z@email.com",
      phone: "+971 50 444 5566",
      licenseNo: "DXB-9012345",
    },
    vehicle: {
      name: "Range Rover Autobiography",
      category: "Luxury",
      plateNo: "D 44556",
      dailyRate: 1400,
    },
    pickupDate: "2026-06-10",
    returnDate: "2026-06-13",
    pickupLocation: "Palm Jumeirah",
    returnLocation: "Palm Jumeirah",
    duration: 3,
    basePrice: 4200,
    insuranceFee: 250,
    deliveryFee: 150,
    totalAmount: 4200,
    paymentStatus: "Paid",
    status: "COMPLETED",
    createdAt: "2026-06-05",
    notes: "Returned in excellent condition.",
  },
  {
    id: "LCR-2026-005",
    customer: {
      name: "James Williams",
      email: "james.w@email.com",
      phone: "+971 52 555 6677",
      licenseNo: "DXB-6789012",
    },
    vehicle: {
      name: "Lamborghini Huracán",
      category: "Supercar",
      plateNo: "E 78901",
      dailyRate: 3500,
    },
    pickupDate: "2026-06-22",
    returnDate: "2026-06-25",
    pickupLocation: "Business Bay",
    returnLocation: "Dubai Airport (DXB)",
    duration: 3,
    basePrice: 10500,
    insuranceFee: 500,
    deliveryFee: 300,
    totalAmount: 10500,
    paymentStatus: "Paid",
    status: "CONFIRMED",
    createdAt: "2026-06-17",
    notes: "International tourist. Needs airport drop-off.",
  },
  {
    id: "LCR-2026-006",
    customer: {
      name: "Omar Al Rashid",
      email: "omar.r@email.com",
      phone: "+971 54 666 7788",
      licenseNo: "DXB-2345678",
    },
    vehicle: {
      name: "Toyota Land Cruiser",
      category: "SUV",
      plateNo: "F 33445",
      dailyRate: 500,
    },
    pickupDate: "2026-06-01",
    returnDate: "2026-06-08",
    pickupLocation: "Deira",
    returnLocation: "Deira",
    duration: 7,
    basePrice: 3500,
    insuranceFee: 200,
    deliveryFee: 0,
    totalAmount: 3500,
    paymentStatus: "Refunded",
    status: "CANCELLED",
    createdAt: "2026-05-28",
    notes: "Customer cancelled due to travel change. Full refund processed.",
  },
  {
    id: "LCR-2026-007",
    customer: {
      name: "Yuki Tanaka",
      email: "yuki.t@email.com",
      phone: "+971 50 777 8899",
      licenseNo: "DXB-8901234",
    },
    vehicle: {
      name: "Audi A8 L",
      category: "Luxury",
      plateNo: "G 55667",
      dailyRate: 900,
    },
    pickupDate: "2026-06-18",
    returnDate: "2026-06-20",
    pickupLocation: "JBR",
    returnLocation: "Dubai Mall",
    duration: 2,
    basePrice: 1800,
    insuranceFee: 120,
    deliveryFee: 100,
    totalAmount: 1800,
    paymentStatus: "Pending",
    status: "PENDING",
    createdAt: "2026-06-15",
    notes: "Requesting child seat.",
  },
  {
    id: "LCR-2026-008",
    customer: {
      name: "David Chen",
      email: "david.c@email.com",
      phone: "+971 55 888 9900",
      licenseNo: "DXB-4567890",
    },
    vehicle: {
      name: "Mercedes-AMG GT",
      category: "Sports",
      plateNo: "H 99001",
      dailyRate: 2200,
    },
    pickupDate: "2026-06-05",
    returnDate: "2026-06-07",
    pickupLocation: "Dubai Marina",
    returnLocation: "Dubai Marina",
    duration: 2,
    basePrice: 4400,
    insuranceFee: 300,
    deliveryFee: 0,
    totalAmount: 4400,
    paymentStatus: "Paid",
    status: "ACTIVE",
    createdAt: "2026-06-02",
    notes: "",
  },
  {
    id: "LCR-2026-009",
    customer: {
      name: "Layla Ibrahim",
      email: "layla.i@email.com",
      phone: "+971 56 999 0011",
      licenseNo: "DXB-0123456",
    },
    vehicle: {
      name: "Nissan Patrol Platinum",
      category: "SUV",
      plateNo: "J 22334",
      dailyRate: 450,
    },
    pickupDate: "2026-06-08",
    returnDate: "2026-06-12",
    pickupLocation: "Al Barsha",
    returnLocation: "Jumeirah",
    duration: 4,
    basePrice: 1800,
    insuranceFee: 100,
    deliveryFee: 50,
    totalAmount: 1800,
    paymentStatus: "Paid",
    status: "COMPLETED",
    createdAt: "2026-06-04",
    notes: "Vehicle returned with minor scratch on rear bumper.",
  },
  {
    id: "LCR-2026-010",
    customer: {
      name: "Carlos Rodriguez",
      email: "carlos.r@email.com",
      phone: "+971 52 111 0022",
      licenseNo: "DXB-1122334",
    },
    vehicle: {
      name: "Ferrari Roma",
      category: "Supercar",
      plateNo: "K 66778",
      dailyRate: 4000,
    },
    pickupDate: "2026-06-25",
    returnDate: "2026-06-28",
    pickupLocation: "Palm Jumeirah",
    returnLocation: "Dubai Airport (DXB)",
    duration: 3,
    basePrice: 12000,
    insuranceFee: 600,
    deliveryFee: 500,
    totalAmount: 12000,
    paymentStatus: "Paid",
    status: "REJECTED",
    createdAt: "2026-06-20",
    notes: "Rejected — invalid international driving permit submitted.",
  },
];

const statusLabels: Record<BookingStatus, string> = {
  PENDING: "Pending",
  CONFIRMED: "Confirmed",
  PAYMENT_PENDING: "Payment Pending",
  PAID: "Paid",
  ACTIVE: "Active",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
  REJECTED: "Rejected",
};

const statusFilterOptions: { value: string; label: string }[] = [
  { value: "ALL", label: "All Statuses" },
  { value: "PENDING", label: "Pending" },
  { value: "CONFIRMED", label: "Confirmed" },
  { value: "ACTIVE", label: "Active" },
  { value: "COMPLETED", label: "Completed" },
  { value: "CANCELLED", label: "Cancelled" },
  { value: "REJECTED", label: "Rejected" },
];

const sortOptions: { value: string; label: string }[] = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "amount-high", label: "Amount: High to Low" },
  { value: "amount-low", label: "Amount: Low to High" },
];

const PAGE_SIZE = 5;

export default function BookingsPage() {
  const { addToast } = useToast();
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === "dark";
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("newest");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [openActionRow, setOpenActionRow] = useState<string | null>(null);
  const [detailBooking, setDetailBooking] = useState<Booking | null>(null);
  const [confirmAction, setConfirmAction] = useState<{
    bookingId: string;
    action: string;
    label: string;
  } | null>(null);
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [detailNotes, setDetailNotes] = useState("");
  const [bookings, setBookings] = useState<Booking[]>(mockBookings);

  const stats = useMemo(() => {
    const total = bookings.length;
    const pending = bookings.filter(
      (b) => b.status === "PENDING"
    ).length;
    const active = bookings.filter(
      (b) => b.status === "ACTIVE"
    ).length;
    const completed = bookings.filter(
      (b) => b.status === "COMPLETED"
    ).length;
    return { total, pending, active, completed };
  }, [bookings]);

  const filteredBookings = useMemo(() => {
    let result = [...bookings];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (b) =>
          b.id.toLowerCase().includes(q) ||
          b.customer.name.toLowerCase().includes(q) ||
          b.vehicle.name.toLowerCase().includes(q)
      );
    }

    if (statusFilter !== "ALL") {
      result = result.filter((b) => b.status === statusFilter);
    }

    if (dateFrom) {
      result = result.filter((b) => b.pickupDate >= dateFrom);
    }
    if (dateTo) {
      result = result.filter((b) => b.returnDate <= dateTo);
    }

    switch (sortBy) {
      case "newest":
        result.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      case "oldest":
        result.sort(
          (a, b) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        );
        break;
      case "amount-high":
        result.sort((a, b) => b.totalAmount - a.totalAmount);
        break;
      case "amount-low":
        result.sort((a, b) => a.totalAmount - b.totalAmount);
        break;
    }

    return result;
  }, [bookings, searchQuery, statusFilter, sortBy, dateFrom, dateTo]);

  const totalPages = Math.ceil(filteredBookings.length / PAGE_SIZE);
  const paginatedBookings = filteredBookings.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const handleStatusChange = (bookingId: string, newStatus: BookingStatus) => {
    setProcessingId(bookingId);
    setTimeout(() => {
      setBookings((prev) =>
        prev.map((b) =>
          b.id === bookingId
            ? {
                ...b,
                status: newStatus,
                paymentStatus:
                  newStatus === "PAID" || newStatus === "ACTIVE"
                    ? "Paid"
                    : b.paymentStatus,
              }
            : b
        )
      );
      setProcessingId(null);
      setConfirmAction(null);
      setOpenActionRow(null);
      addToast(`Booking ${bookingId} updated to ${statusLabels[newStatus]}`);
      if (detailBooking?.id === bookingId) {
        setDetailBooking((prev) =>
          prev
            ? {
                ...prev,
                status: newStatus,
                paymentStatus:
                  newStatus === "PAID" || newStatus === "ACTIVE"
                    ? "Paid"
                    : prev.paymentStatus,
              }
            : null
        );
      }
    }, 600);
  };

  const formatDateShort = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-AE", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getAvailableActions = (status: BookingStatus) => {
    const actions: {
      action: string;
      label: string;
      icon: React.ReactNode;
      color: string;
      newStatus: BookingStatus;
    }[] = [];

    switch (status) {
      case "PENDING":
        actions.push({
          action: "confirm",
          label: "Confirm Booking",
          icon: <CheckCircle className="w-3.5 h-3.5" />,
          color: "text-emerald-400",
          newStatus: "CONFIRMED",
        });
        actions.push({
          action: "reject",
          label: "Reject Booking",
          icon: <XCircle className="w-3.5 h-3.5" />,
          color: "text-red-400",
          newStatus: "REJECTED",
        });
        break;
      case "CONFIRMED":
        actions.push({
          action: "mark-paid",
          label: "Mark as Paid",
          icon: <DollarSign className="w-3.5 h-3.5" />,
          color: "text-emerald-400",
          newStatus: "PAID",
        });
        actions.push({
          action: "activate",
          label: "Mark Active",
          icon: <CheckCircle className="w-3.5 h-3.5" />,
          color: "text-emerald-400",
          newStatus: "ACTIVE",
        });
        actions.push({
          action: "cancel",
          label: "Cancel Booking",
          icon: <XCircle className="w-3.5 h-3.5" />,
          color: "text-red-400",
          newStatus: "CANCELLED",
        });
        break;
      case "PAID":
        actions.push({
          action: "activate",
          label: "Mark Active",
          icon: <CheckCircle className="w-3.5 h-3.5" />,
          color: "text-emerald-400",
          newStatus: "ACTIVE",
        });
        actions.push({
          action: "cancel",
          label: "Cancel Booking",
          icon: <XCircle className="w-3.5 h-3.5" />,
          color: "text-red-400",
          newStatus: "CANCELLED",
        });
        break;
      case "ACTIVE":
        actions.push({
          action: "complete",
          label: "Mark Completed",
          icon: <CheckCircle className="w-3.5 h-3.5" />,
          color: "text-emerald-400",
          newStatus: "COMPLETED",
        });
        break;
      default:
        break;
    }
    return actions;
  };

  const statCards = [
    {
      label: "Total Bookings",
      value: stats.total,
      icon: Calendar,
      color: "text-sky-400",
      bgColor: "bg-sky-400/10",
    },
    {
      label: "Pending",
      value: stats.pending,
      icon: Clock,
      color: "text-yellow-400",
      bgColor: "bg-yellow-400/10",
    },
    {
      label: "Active Rentals",
      value: stats.active,
      icon: CheckCircle,
      color: "text-emerald-400",
      bgColor: "bg-emerald-400/10",
    },
    {
      label: "Completed",
      value: stats.completed,
      icon: DollarSign,
      color: "text-zinc-400",
      bgColor: "bg-zinc-400/10",
    },
  ];

  return (
    <div className={`min-h-screen p-6 lg:p-8 ${isDark ? "bg-[#0a0a0a]" : "bg-gray-50"}`}>
      <div className="mx-auto max-w-[1600px] space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className={`text-2xl font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>
            {t.admin.bookingManagement}
          </h1>
          <p className={`mt-1 text-sm ${isDark ? "text-zinc-500" : "text-gray-500"}`}>
            {t.admin.manageReservations}
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-xl border border-[#2a2a2a] bg-[#111] p-4"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-lg",
                      stat.bgColor
                    )}
                  >
                    <Icon className={cn("h-4 w-4", stat.color)} />
                  </div>
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                      {stat.label}
                    </p>
                    <p className="text-xl font-bold text-white">{stat.value}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Toolbar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="rounded-xl border border-[#2a2a2a] bg-[#111] p-4"
        >
          <div className="flex flex-wrap items-center gap-3">
            {/* Search */}
            <div className="relative flex-1 min-w-[240px]">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                placeholder="Search by booking ID, customer, or vehicle..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] py-2 pl-10 pr-4 text-sm text-white placeholder-zinc-600 focus:border-[#4B5320] focus:outline-none transition-colors"
              />
            </div>

            {/* Status Filter */}
            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="appearance-none rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] py-2 pl-3 pr-9 text-sm text-zinc-300 focus:border-[#4B5320] focus:outline-none transition-colors cursor-pointer"
              >
                {statusFilterOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            </div>

            {/* Date Range */}
            <div className="flex items-center gap-2">
              <div className="relative">
                <Calendar className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
                <input
                  type="date"
                  value={dateFrom}
                  onChange={(e) => {
                    setDateFrom(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="appearance-none rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] py-2 pl-8 pr-3 text-xs text-zinc-300 focus:border-[#4B5320] focus:outline-none transition-colors"
                />
              </div>
              <span className="text-zinc-600 text-xs">to</span>
              <div className="relative">
                <Calendar className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
                <input
                  type="date"
                  value={dateTo}
                  onChange={(e) => {
                    setDateTo(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="appearance-none rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] py-2 pl-8 pr-3 text-xs text-zinc-300 focus:border-[#4B5320] focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Sort */}
            <div className="relative">
              <ArrowUpDown className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] py-2 pl-8 pr-9 text-sm text-zinc-300 focus:border-[#4B5320] focus:outline-none transition-colors cursor-pointer"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            </div>
          </div>
        </motion.div>

        {/* Bookings Table */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="rounded-xl border border-[#2a2a2a] bg-[#111]"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#2a2a2a]">
                  {[
                    "Booking ID",
                    "Customer",
                    "Vehicle",
                    "Pickup / Return",
                    "Duration",
                    "Total",
                    "Payment",
                    "Status",
                    "Actions",
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-zinc-600 whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paginatedBookings.length === 0 ? (
                  <tr>
                    <td
                      colSpan={9}
                      className="px-6 py-16 text-center text-sm text-zinc-500"
                    >
                      No bookings found matching your filters.
                    </td>
                  </tr>
                ) : (
                  paginatedBookings.map((booking) => (
                    <tr
                      key={booking.id}
                      className="border-b border-[#2a2a2a]/50 transition-colors hover:bg-[#0e0e0e]"
                    >
                      <td className="whitespace-nowrap px-4 py-4 text-xs font-mono text-[#D4A843]">
                        {booking.id}
                      </td>
                      <td className="whitespace-nowrap px-4 py-4">
                        <div>
                          <p className="text-xs font-medium text-zinc-200">
                            {booking.customer.name}
                          </p>
                          <p className="text-[10px] text-zinc-500">
                            {booking.customer.phone}
                          </p>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-4">
                        <div>
                          <p className="text-xs font-medium text-zinc-300">
                            {booking.vehicle.name}
                          </p>
                          <p className="text-[10px] text-zinc-500">
                            {booking.vehicle.plateNo}
                          </p>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-4">
                        <div>
                          <p className="text-xs text-zinc-300">
                            {formatDateShort(booking.pickupDate)}
                          </p>
                          <p className="text-[10px] text-zinc-500">
                            to {formatDateShort(booking.returnDate)}
                          </p>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-xs text-zinc-400">
                        {booking.duration} day{booking.duration > 1 ? "s" : ""}
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-xs font-medium text-white">
                        {formatPrice(booking.totalAmount)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-4">
                        <span
                          className={cn(
                            "inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium",
                            booking.paymentStatus === "Paid"
                              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                              : booking.paymentStatus === "Pending"
                              ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                              : "bg-zinc-500/10 text-zinc-400 border-zinc-500/20"
                          )}
                        >
                          {booking.paymentStatus}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-4">
                        <span
                          className={cn(
                            "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-medium",
                            BOOKING_STATUS_COLORS[booking.status]
                          )}
                        >
                          {statusLabels[booking.status]}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-4">
                        <div className="relative">
                          <button
                            onClick={() =>
                              setOpenActionRow(
                                openActionRow === booking.id
                                  ? null
                                  : booking.id
                              )
                            }
                            className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-1.5 text-zinc-400 transition-colors hover:border-[#4B5320]/40 hover:text-white"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </button>

                          <AnimatePresence>
                            {openActionRow === booking.id && (
                              <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: -4 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: -4 }}
                                transition={{ duration: 0.15 }}
                                className="absolute right-0 top-full z-30 mt-1 w-52 overflow-hidden rounded-xl border border-[#2a2a2a] bg-[#111] shadow-2xl"
                              >
                                <button
                                  onClick={() => {
                                    setDetailBooking(booking);
                                    setDetailNotes(booking.notes);
                                    setOpenActionRow(null);
                                  }}
                                  className="flex w-full items-center gap-2.5 px-4 py-2.5 text-xs text-zinc-300 transition-colors hover:bg-[#1a1a1a]"
                                >
                                  <Eye className="h-3.5 w-3.5 text-sky-400" />
                                  View Details
                                </button>
                                <div className="border-t border-[#2a2a2a]" />
                                {getAvailableActions(booking.status).map(
                                  (act) => (
                                    <button
                                      key={act.action}
                                      onClick={() => {
                                        setConfirmAction({
                                          bookingId: booking.id,
                                          action: act.action,
                                          label: act.label,
                                        });
                                        setOpenActionRow(null);
                                      }}
                                      className="flex w-full items-center gap-2.5 px-4 py-2.5 text-xs transition-colors hover:bg-[#1a1a1a]"
                                    >
                                      <span className={act.color}>
                                        {act.icon}
                                      </span>
                                      <span className={act.color}>
                                        {act.label}
                                      </span>
                                    </button>
                                  )
                                )}
                                {getAvailableActions(booking.status)
                                  .length === 0 && (
                                  <p className="px-4 py-3 text-[10px] text-zinc-600">
                                    No actions available for this status.
                                  </p>
                                )}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-[#2a2a2a] px-4 py-3">
              <p className="text-xs text-zinc-600">
                Showing {(currentPage - 1) * PAGE_SIZE + 1}–
                {Math.min(currentPage * PAGE_SIZE, filteredBookings.length)} of{" "}
                {filteredBookings.length} bookings
              </p>
              <div className="flex items-center gap-1">
                <button
                  onClick={() =>
                    setCurrentPage((p) => Math.max(1, p - 1))
                  }
                  disabled={currentPage === 1}
                  className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-1.5 text-xs text-zinc-400 transition-colors hover:border-[#4B5320]/40 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={cn(
                        "min-w-[32px] rounded-lg px-2 py-1.5 text-xs font-medium transition-colors",
                        currentPage === page
                          ? "bg-[#4B5320] text-white"
                          : "border border-[#2a2a2a] bg-[#0a0a0a] text-zinc-400 hover:border-[#4B5320]/40 hover:text-white"
                      )}
                    >
                      {page}
                    </button>
                  )
                )}
                <button
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  disabled={currentPage === totalPages}
                  className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-3 py-1.5 text-xs text-zinc-400 transition-colors hover:border-[#4B5320]/40 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Confirmation Dialog */}
      <Modal
        isOpen={!!confirmAction}
        onClose={() => setConfirmAction(null)}
        title="Confirm Action"
        size="sm"
      >
        {confirmAction && (
          <div className="space-y-4">
            <p className="text-sm text-zinc-300">
              Are you sure you want to{" "}
              <span className="font-semibold text-white">
                {confirmAction.label.toLowerCase()}
              </span>{" "}
              for booking{" "}
              <span className="font-mono text-[#D4A843]">
                {confirmAction.bookingId}
              </span>
              ?
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setConfirmAction(null)}
                className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-4 py-2 text-xs text-zinc-400 transition-colors hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  const booking = bookings.find(
                    (b) => b.id === confirmAction.bookingId
                  );
                  if (!booking) return;
                  const availableActions = getAvailableActions(booking.status);
                  const matched = availableActions.find(
                    (a) => a.action === confirmAction.action
                  );
                  if (matched) {
                    handleStatusChange(
                      confirmAction.bookingId,
                      matched.newStatus
                    );
                  }
                }}
                disabled={processingId === confirmAction.bookingId}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium text-white transition-colors",
                  confirmAction.action === "reject" ||
                    confirmAction.action === "cancel"
                    ? "bg-red-600 hover:bg-red-700"
                    : "bg-[#4B5320] hover:bg-[#5a6828]"
                )}
              >
                {processingId === confirmAction.bookingId && (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                )}
                Confirm
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Booking Detail Modal */}
      <Modal
        isOpen={!!detailBooking}
        onClose={() => setDetailBooking(null)}
        title={`Booking ${detailBooking?.id}`}
        size="xl"
      >
        {detailBooking && (
          <div className="space-y-6">
            {/* Status Banner */}
            <div className="flex items-center justify-between">
              <span
                className={cn(
                  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium",
                  BOOKING_STATUS_COLORS[detailBooking.status]
                )}
              >
                {statusLabels[detailBooking.status]}
              </span>
              <span className="text-[10px] text-zinc-600">
                Created {formatDateShort(detailBooking.createdAt)}
              </span>
            </div>

            {/* Two-column layout */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Customer Info */}
              <div className="space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Customer Information
                </h3>
                <div className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-xs text-zinc-500">Name</span>
                    <span className="text-xs font-medium text-zinc-200">
                      {detailBooking.customer.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-zinc-500">Email</span>
                    <span className="text-xs text-zinc-300">
                      {detailBooking.customer.email}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-zinc-500">Phone</span>
                    <span className="text-xs text-zinc-300">
                      {detailBooking.customer.phone}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-zinc-500">License No.</span>
                    <span className="text-xs font-mono text-zinc-300">
                      {detailBooking.customer.licenseNo}
                    </span>
                  </div>
                </div>
              </div>

              {/* Vehicle Info */}
              <div className="space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Vehicle Information
                </h3>
                <div className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-xs text-zinc-500">Vehicle</span>
                    <span className="text-xs font-medium text-zinc-200">
                      {detailBooking.vehicle.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-zinc-500">Category</span>
                    <span className="text-xs text-zinc-300">
                      {detailBooking.vehicle.category}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-zinc-500">Plate No.</span>
                    <span className="text-xs font-mono text-zinc-300">
                      {detailBooking.vehicle.plateNo}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-zinc-500">Daily Rate</span>
                    <span className="text-xs text-zinc-300">
                      {formatPrice(detailBooking.vehicle.dailyRate)}/day
                    </span>
                  </div>
                </div>
              </div>

              {/* Rental Dates */}
              <div className="space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Rental Dates
                </h3>
                <div className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-xs text-zinc-500">Pickup Date</span>
                    <span className="text-xs text-zinc-200">
                      {formatDateShort(detailBooking.pickupDate)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-zinc-500">Return Date</span>
                    <span className="text-xs text-zinc-200">
                      {formatDateShort(detailBooking.returnDate)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-zinc-500">Duration</span>
                    <span className="text-xs text-zinc-200">
                      {detailBooking.duration} day
                      {detailBooking.duration > 1 ? "s" : ""}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-zinc-500">
                      Pickup Location
                    </span>
                    <span className="text-xs text-zinc-300">
                      {detailBooking.pickupLocation}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-zinc-500">
                      Return Location
                    </span>
                    <span className="text-xs text-zinc-300">
                      {detailBooking.returnLocation}
                    </span>
                  </div>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Price Breakdown
                </h3>
                <div className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-xs text-zinc-500">
                      Base ({detailBooking.duration} ×{" "}
                      {formatPrice(detailBooking.vehicle.dailyRate)})
                    </span>
                    <span className="text-xs text-zinc-300">
                      {formatPrice(detailBooking.basePrice)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-zinc-500">
                      Insurance Fee
                    </span>
                    <span className="text-xs text-zinc-300">
                      {formatPrice(detailBooking.insuranceFee)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-zinc-500">Delivery Fee</span>
                    <span className="text-xs text-zinc-300">
                      {formatPrice(detailBooking.deliveryFee)}
                    </span>
                  </div>
                  <div className="border-t border-[#2a2a2a] pt-2">
                    <div className="flex justify-between">
                      <span className="text-xs font-semibold text-zinc-400">
                        Total
                      </span>
                      <span className="text-sm font-bold text-white">
                        {formatPrice(detailBooking.totalAmount)}
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-between pt-1">
                    <span className="text-xs text-zinc-500">
                      Payment Status
                    </span>
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium",
                        detailBooking.paymentStatus === "Paid"
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                          : detailBooking.paymentStatus === "Pending"
                          ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                          : "bg-zinc-500/10 text-zinc-400 border-zinc-500/20"
                      )}
                    >
                      {detailBooking.paymentStatus}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Admin Notes */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Admin Notes
              </h3>
              <textarea
                value={detailNotes}
                onChange={(e) => setDetailNotes(e.target.value)}
                placeholder="Add internal notes about this booking..."
                rows={3}
                className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-3 text-sm text-white placeholder-zinc-600 focus:border-[#4B5320] focus:outline-none transition-colors resize-none"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-2 border-t border-[#2a2a2a] pt-4">
              {getAvailableActions(detailBooking.status).map((act) => (
                <button
                  key={act.action}
                  onClick={() => {
                    setConfirmAction({
                      bookingId: detailBooking.id,
                      action: act.action,
                      label: act.label,
                    });
                  }}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-colors",
                    act.action === "reject" || act.action === "cancel"
                      ? "border border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20"
                      : "border border-[#4B5320]/30 bg-[#4B5320]/10 text-[#8B9A50] hover:bg-[#4B5320]/20"
                  )}
                >
                  {act.icon}
                  {act.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </Modal>

      {/* Click outside to close action row */}
      {openActionRow && (
        <div
          className="fixed inset-0 z-20"
          onClick={() => setOpenActionRow(null)}
        />
      )}
    </div>
  );
}
