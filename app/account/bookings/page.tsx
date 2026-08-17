"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Car,
  ChevronRight,
  ChevronLeft,
  Calendar,
  MapPin,
  Inbox,
} from "lucide-react";
import { cn, formatPrice, formatDateShort } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

type BookingStatus = "active" | "upcoming" | "completed" | "cancelled";

const allBookings = [
  {
    id: "LCR-2026-00123",
    vehicle: "BMW M4 Competition",
    image: null,
    year: 2025,
    pickupDate: "2026-08-10",
    returnDate: "2026-08-15",
    pickupLocation: "Dubai Marina",
    returnLocation: "Dubai Marina",
    status: "active" as BookingStatus,
    amount: 4250,
  },
  {
    id: "LCR-2026-00118",
    vehicle: "Mercedes GLE 63 AMG",
    image: null,
    year: 2025,
    pickupDate: "2026-08-22",
    returnDate: "2026-08-25",
    pickupLocation: "Dubai Airport (DXB)",
    returnLocation: "Dubai Airport (DXB)",
    status: "upcoming" as BookingStatus,
    amount: 3100,
  },
  {
    id: "LCR-2026-00115",
    vehicle: "Audi RS Q8",
    image: null,
    year: 2024,
    pickupDate: "2026-08-28",
    returnDate: "2026-09-02",
    pickupLocation: "Palm Jumeirah",
    returnLocation: "Palm Jumeirah",
    status: "upcoming" as BookingStatus,
    amount: 5200,
  },
  {
    id: "LCR-2026-00112",
    vehicle: "Lamborghini Huracan",
    image: null,
    year: 2024,
    pickupDate: "2026-07-28",
    returnDate: "2026-08-02",
    pickupLocation: "DIFC",
    returnLocation: "DIFC",
    status: "completed" as BookingStatus,
    amount: 6750,
  },
  {
    id: "LCR-2026-00098",
    vehicle: "Range Rover Sport",
    image: null,
    year: 2025,
    pickupDate: "2026-07-10",
    returnDate: "2026-07-12",
    pickupLocation: "JBR Walk",
    returnLocation: "JBR Walk",
    status: "cancelled" as BookingStatus,
    amount: 1300,
  },
];

const ITEMS_PER_PAGE = 4;

export default function BookingsPage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { t } = useI18n();
  const [activeFilter, setActiveFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const filterTabs: { label: string; value: string }[] = [
    { label: t.account.all, value: "all" },
    { label: t.account.active, value: "active" },
    { label: t.account.upcoming, value: "upcoming" },
    { label: t.account.completed, value: "completed" },
    { label: t.account.cancelled, value: "cancelled" },
  ];

  const statusConfig: Record<BookingStatus, { label: string; variant: "success" | "warning" | "info" | "danger" | "default" }> = {
    active: { label: t.account.active, variant: "success" },
    upcoming: { label: t.account.upcoming, variant: "info" },
    completed: { label: t.account.completed, variant: "default" },
    cancelled: { label: t.account.cancelled, variant: "danger" },
  };

  const filtered = activeFilter === "all"
    ? allBookings
    : allBookings.filter((b) => b.status === activeFilter);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleFilterChange = (value: string) => {
    setActiveFilter(value);
    setCurrentPage(1);
  };

  return (
    <div className={cn("min-h-screen py-8 px-4 sm:px-6 lg:px-8", isDark ? "bg-[#0a0a0a]" : "bg-[#f8f9fa]")}>
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className={cn("text-3xl font-bold", isDark ? "text-white" : "text-gray-900")}>{t.account.myBookings}</h1>
          <p className={cn("text-sm mt-1", isDark ? "text-gray-400" : "text-gray-500")}>
            {t.account.trackBookings}
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap gap-2"
        >
          {filterTabs.map((tab) => {
            const count =
              tab.value === "all"
                ? allBookings.length
                : allBookings.filter((b) => b.status === tab.value).length;
            return (
              <button
                key={tab.value}
                onClick={() => handleFilterChange(tab.value)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200",
                  activeFilter === tab.value
                    ? "bg-lion text-white shadow-lg shadow-lion/20"
                    : cn(
                        isDark ? "bg-white/5 border border-white/10 text-gray-400 hover:text-gray-200 hover:border-white/20" : "bg-gray-100 border border-gray-200 text-gray-500 hover:text-gray-700 hover:border-gray-300"
                      )
                )}
              >
                {tab.label}
                <span
                  className={cn(
                    "text-xs px-1.5 py-0.5 rounded-md font-semibold",
                    activeFilter === tab.value
                      ? "bg-white/20"
                      : cn(isDark ? "bg-white/10 text-gray-500" : "bg-gray-200 text-gray-400")
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Bookings List */}
        {paginated.length === 0 ? (
          <EmptyState
            icon={<Inbox className="h-8 w-8" />}
            title={t.account.noBookings}
            description={t.account.noBookingsDesc}
          />
        ) : (
          <div className="space-y-4">
            {paginated.map((booking, index) => {
              const status = statusConfig[booking.status];
              return (
                <motion.div
                  key={booking.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                >
                  <Link
                    href={`/account/bookings/${booking.id}`}
                    className="block group"
                  >
                    <Card className="hover:border-lion/30 transition-all duration-300">
                      <CardContent className="flex flex-col sm:flex-row gap-5">
                        {/* Car Image Placeholder */}
                        <div className={cn("relative w-full sm:w-48 h-32 sm:h-28 rounded-xl overflow-hidden flex-shrink-0", isDark ? "bg-white/5 border border-white/10" : "bg-gray-100 border border-gray-200")}>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Car className={cn("h-10 w-10", isDark ? "text-gray-600" : "text-gray-400")} />
                          </div>
                          <Badge
                            variant={status.variant}
                            className="absolute top-2 left-2 z-10"
                          >
                            {status.label}
                          </Badge>
                        </div>

                        {/* Booking Info */}
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <h3 className={cn("text-base font-semibold transition-colors group-hover:text-lion", isDark ? "text-white" : "text-gray-900")}>
                                  {booking.vehicle}
                                </h3>
                                <p className={cn("text-xs mt-0.5 font-mono", isDark ? "text-gray-500" : "text-gray-400")}>
                                  {booking.id}
                                </p>
                              </div>
                              <span className={cn("text-lg font-bold whitespace-nowrap", isDark ? "text-white" : "text-gray-900")}>
                                {formatPrice(booking.amount)}
                              </span>
                            </div>

                            <div className={cn("mt-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-sm", isDark ? "text-gray-400" : "text-gray-500")}>
                              <div className="flex items-center gap-1.5">
                                <Calendar className="h-3.5 w-3.5 text-lion/70" />
                                <span>
                                  {formatDateShort(booking.pickupDate)} –{" "}
                                  {formatDateShort(booking.returnDate)}
                                </span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <MapPin className="h-3.5 w-3.5 text-lion/70" />
                                <span>{booking.pickupLocation}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Arrow */}
                        <div className="hidden sm:flex items-center">
                          <ChevronRight className={cn("h-5 w-5 transition-colors group-hover:text-lion", isDark ? "text-gray-600" : "text-gray-400")} />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex items-center justify-center gap-3 pt-4"
          >
            <Button
              variant="secondary"
              size="sm"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
            >
              <ChevronLeft className="h-4 w-4" />
              {t.carsPage.previous}
            </Button>
            <div className="flex items-center gap-1.5">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={cn(
                    "h-8 w-8 rounded-lg text-sm font-medium transition-all duration-200",
                    page === currentPage
                      ? "bg-lion text-white shadow-lg shadow-lion/20"
                      : cn(
                          isDark ? "bg-white/5 text-gray-400 hover:text-gray-200 border border-white/10" : "bg-gray-100 text-gray-500 hover:text-gray-700 border border-gray-200"
                        )
                  )}
                >
                  {page}
                </button>
              ))}
            </div>
            <Button
              variant="secondary"
              size="sm"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
            >
              {t.carsPage.next}
              <ChevronRight className="h-4 w-4" />
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
