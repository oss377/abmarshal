"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  User,
  Car,
  Calendar,
  Clock,
  DollarSign,
  Edit3,
  Mail,
  Phone,
  Globe,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

export default function AccountPage() {
  const { addToast } = useToast();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { t } = useI18n();
  const [profile, setProfile] = useState({
    name: "Ahmed Al Rashid",
    email: "ahmed.rashid@email.com",
    phone: "+971 50 123 4567",
    country: "United Arab Emirates",
  });

  const overviewCards = [
    {
      label: t.account.totalBookings,
      value: "5",
      icon: Car,
      color: "text-lion",
      bg: "bg-lion/10",
    },
    {
      label: t.account.activeBookings,
      value: "1",
      icon: Clock,
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
    },
    {
      label: t.account.completedBookings,
      value: "2",
      icon: Calendar,
      color: "text-blue-400",
      bg: "bg-blue-400/10",
    },
    {
      label: t.account.totalSpent,
      value: "AED 15,400",
      icon: DollarSign,
      color: "text-gold",
      bg: "bg-gold/10",
    },
  ];

  const recentBookings = [
    {
      id: "LCR-2026-00123",
      vehicle: "BMW M4 Competition",
      pickupDate: "2026-08-10",
      returnDate: "2026-08-15",
      status: "active" as const,
      amount: 4250,
    },
    {
      id: "LCR-2026-00118",
      vehicle: "Mercedes GLE 63 AMG",
      pickupDate: "2026-08-22",
      returnDate: "2026-08-25",
      status: "upcoming" as const,
      amount: 3100,
    },
    {
      id: "LCR-2026-00112",
      vehicle: "Lamborghini Huracan",
      pickupDate: "2026-07-28",
      returnDate: "2026-08-02",
      status: "completed" as const,
      amount: 6750,
    },
    {
      id: "LCR-2026-00098",
      vehicle: "Range Rover Sport",
      pickupDate: "2026-07-10",
      returnDate: "2026-07-12",
      status: "cancelled" as const,
      amount: 1300,
    },
  ];

  const statusConfig: Record<string, { label: string; variant: "success" | "warning" | "info" | "danger" | "default" }> = {
    active: { label: t.account.active, variant: "success" },
    upcoming: { label: t.account.upcoming, variant: "info" },
    completed: { label: t.account.completed, variant: "default" },
    cancelled: { label: t.account.cancelled, variant: "danger" },
  };

  const handleUpdateProfile = () => {
    addToast(t.account.profileUpdated, "success");
  };

  return (
    <div className={cn("min-h-screen py-8 px-4 sm:px-6 lg:px-8", isDark ? "bg-[#0a0a0a]" : "bg-[#f8f9fa]")}>
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-1"
        >
          <h1 className={cn("text-3xl font-bold", isDark ? "text-white" : "text-gray-900")}>
            {t.account.welcomeBack}, <span className="text-lion">{profile.name.split(" ")[0]}</span>
          </h1>
          <p className={cn("text-sm", isDark ? "text-gray-400" : "text-gray-500")}>
            {t.account.manageBookings}
          </p>
        </motion.div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {overviewCards.map((card, index) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="relative overflow-hidden">
                <CardContent className="flex items-center gap-4">
                  <div className={cn("p-3 rounded-xl", card.bg)}>
                    <card.icon className={cn("h-5 w-5", card.color)} />
                  </div>
                  <div>
                    <p className={cn("text-xs font-medium uppercase tracking-wider", isDark ? "text-gray-400" : "text-gray-500")}>
                      {card.label}
                    </p>
                    <p className={cn("text-xl font-bold mt-0.5", isDark ? "text-white" : "text-gray-900")}>
                      {card.value}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Recent Bookings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>{t.account.recentBookings}</CardTitle>
              <Link
                href="/account/bookings"
                className="inline-flex items-center gap-1 text-sm text-lion hover:text-lion-light transition-colors font-medium"
              >
                {t.account.viewAll}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </CardHeader>
            <CardContent>
              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className={cn("border-b", isDark ? "border-white/10" : "border-black/10")}>
                      <th className={cn("text-left py-3 text-xs font-semibold uppercase tracking-wider", isDark ? "text-gray-400" : "text-gray-500")}>
                        {t.account.bookingRef}
                      </th>
                      <th className={cn("text-left py-3 text-xs font-semibold uppercase tracking-wider", isDark ? "text-gray-400" : "text-gray-500")}>
                        {t.account.vehicle}
                      </th>
                      <th className={cn("text-left py-3 text-xs font-semibold uppercase tracking-wider", isDark ? "text-gray-400" : "text-gray-500")}>
                        {t.account.dates}
                      </th>
                      <th className={cn("text-left py-3 text-xs font-semibold uppercase tracking-wider", isDark ? "text-gray-400" : "text-gray-500")}>
                        {t.account.status}
                      </th>
                      <th className={cn("text-right py-3 text-xs font-semibold uppercase tracking-wider", isDark ? "text-gray-400" : "text-gray-500")}>
                        {t.account.amount}
                      </th>
                      <th className="w-10"></th>
                    </tr>
                  </thead>
                  <tbody className={cn("divide-y", isDark ? "divide-white/5" : "divide-black/5")}>
                    {recentBookings.map((booking) => {
                      const status = statusConfig[booking.status];
                      return (
                        <tr
                          key={booking.id}
                          className={cn("group transition-colors", isDark ? "hover:bg-white/5" : "hover:bg-gray-50")}
                        >
                          <td className="py-4">
                            <span className={cn("text-sm font-medium", isDark ? "text-white" : "text-gray-900")}>
                              {booking.id}
                            </span>
                          </td>
                          <td className="py-4">
                            <span className={cn("text-sm", isDark ? "text-gray-300" : "text-gray-600")}>
                              {booking.vehicle}
                            </span>
                          </td>
                          <td className="py-4">
                            <span className={cn("text-sm", isDark ? "text-gray-400" : "text-gray-500")}>
                              {new Date(booking.pickupDate).toLocaleDateString("en-GB", {
                                day: "numeric",
                                month: "short",
                              })}{" "}
                              –{" "}
                              {new Date(booking.returnDate).toLocaleDateString("en-GB", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              })}
                            </span>
                          </td>
                          <td className="py-4">
                            <Badge variant={status.variant}>{status.label}</Badge>
                          </td>
                          <td className="py-4 text-right">
                            <span className={cn("text-sm font-semibold", isDark ? "text-white" : "text-gray-900")}>
                              {formatPrice(booking.amount)}
                            </span>
                          </td>
                          <td className="py-4">
                            <Link
                              href={`/account/bookings/${booking.id}`}
                              className={cn("transition-colors", isDark ? "text-gray-500 hover:text-lion" : "text-gray-400 hover:text-lion")}
                            >
                              <ChevronRight className="h-4 w-4" />
                            </Link>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="md:hidden space-y-3">
                {recentBookings.map((booking) => {
                  const status = statusConfig[booking.status];
                  return (
                    <Link
                      key={booking.id}
                      href={`/account/bookings/${booking.id}`}
                      className={cn(
                        "block p-4 rounded-xl transition-all",
                        isDark ? "bg-white/5 border border-white/10 hover:border-lion/20" : "bg-gray-50 border border-gray-200 hover:border-lion/20"
                      )}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <span className={cn("text-sm font-medium", isDark ? "text-white" : "text-gray-900")}>
                          {booking.vehicle}
                        </span>
                        <Badge variant={status.variant}>{status.label}</Badge>
                      </div>
                      <p className={cn("text-xs mb-2", isDark ? "text-gray-500" : "text-gray-400")}>{booking.id}</p>
                      <div className="flex items-center justify-between">
                        <span className={cn("text-xs", isDark ? "text-gray-400" : "text-gray-500")}>
                          {new Date(booking.pickupDate).toLocaleDateString("en-GB", {
                            day: "numeric",
                            month: "short",
                          })}{" "}
                          –{" "}
                          {new Date(booking.returnDate).toLocaleDateString("en-GB", {
                            day: "numeric",
                            month: "short",
                          })}
                        </span>
                        <span className={cn("text-sm font-semibold", isDark ? "text-white" : "text-gray-900")}>
                          {formatPrice(booking.amount)}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Profile Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5 text-lion" />
                {t.account.profileSettings}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label={t.auth.fullName}
                  icon={<User className="h-4 w-4" />}
                  value={profile.name}
                  onChange={(e) =>
                    setProfile({ ...profile, name: e.target.value })
                  }
                />
                <Input
                  label={t.auth.email}
                  type="email"
                  icon={<Mail className="h-4 w-4" />}
                  value={profile.email}
                  onChange={(e) =>
                    setProfile({ ...profile, email: e.target.value })
                  }
                />
                <Input
                  label={t.auth.phone}
                  type="tel"
                  icon={<Phone className="h-4 w-4" />}
                  value={profile.phone}
                  onChange={(e) =>
                    setProfile({ ...profile, phone: e.target.value })
                  }
                />
                <Input
                  label={t.auth.country}
                  icon={<Globe className="h-4 w-4" />}
                  value={profile.country}
                  onChange={(e) =>
                    setProfile({ ...profile, country: e.target.value })
                  }
                />
              </div>
              <div className="flex justify-end pt-2">
                <Button variant="primary" size="md" onClick={handleUpdateProfile}>
                  <Edit3 className="h-4 w-4" />
                  {t.account.updateProfile}
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
