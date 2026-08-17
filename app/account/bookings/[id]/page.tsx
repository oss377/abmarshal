"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ChevronRight,
  Car,
  Calendar,
  MapPin,
  Clock,
  User,
  Phone,
  Mail,
  Printer,
  MessageCircle,
  XCircle,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  CreditCard,
  Shield,
  FileText,
} from "lucide-react";
import { cn, formatPrice, formatDateShort } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

const bookingData = {
  id: "LCR-2026-00123",
  status: "active" as const,
  vehicle: {
    name: "BMW M4 Competition",
    year: 2025,
    category: "Sports",
    transmission: "Automatic",
    fuelType: "Petrol",
    seats: 4,
    dailyRate: 850,
  },
  rental: {
    pickupDate: "2026-08-10",
    returnDate: "2026-08-15",
    pickupLocation: "Dubai Marina Office",
    returnLocation: "Dubai Marina Office",
    days: 5,
  },
  pricing: {
    basePrice: 4250,
    insurance: 500,
    deliveryFee: 0,
    discount: 0,
    tax: 237,
    total: 4987,
  },
  customer: {
    name: "Ahmed Al Rashid",
    email: "ahmed.rashid@email.com",
    phone: "+971 50 123 4567",
    licenseNumber: "DXB-2024-78901",
  },
};

export default function BookingDetailPage() {
  const router = useRouter();
  const { addToast } = useToast();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { t } = useI18n();
  const [showCancelModal, setShowCancelModal] = useState(false);

  const booking = bookingData;

  const statusConfig: Record<string, { label: string; variant: "success" | "warning" | "info" | "danger" | "default"; bg: string }> = {
    active: {
      label: t.account.activeRental,
      variant: "success",
      bg: "bg-emerald-500/10 border-emerald-500/20",
    },
    upcoming: {
      label: t.account.upcoming,
      variant: "info",
      bg: "bg-blue-500/10 border-blue-500/20",
    },
    completed: {
      label: t.account.completed,
      variant: "default",
      bg: cn(isDark ? "bg-white/5 border-white/10" : "bg-gray-100 border-gray-200"),
    },
    cancelled: {
      label: t.account.cancelled,
      variant: "danger",
      bg: "bg-red-500/10 border-red-500/20",
    },
  };

  const timeline = [
    {
      status: t.account.bookingConfirmed,
      date: "2026-08-01T10:30:00",
      icon: CheckCircle2,
      color: "text-blue-400",
      description: t.account.bookingConfirmedDesc,
    },
    {
      status: t.account.vehiclePrepared,
      date: "2026-08-09T14:00:00",
      icon: Car,
      color: "text-amber-400",
      description: t.account.vehiclePreparedDesc,
    },
    {
      status: t.account.readyForPickup,
      date: "2026-08-10T08:00:00",
      icon: MapPin,
      color: "text-emerald-400",
      description: t.account.readyForPickupDesc,
    },
    {
      status: t.account.pickedUp,
      date: "2026-08-10T09:15:00",
      icon: CheckCircle2,
      color: "text-emerald-400",
      description: t.account.pickedUpDesc,
    },
  ];

  const status = statusConfig[booking.status];

  const handleCancelBooking = () => {
    setShowCancelModal(false);
    addToast(t.account.bookingCancelled, "info");
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={cn("min-h-screen py-8 px-4 sm:px-6 lg:px-8", isDark ? "bg-[#0a0a0a]" : "bg-[#f8f9fa]")}>
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn("flex items-center gap-2 text-sm", isDark ? "text-gray-500" : "text-gray-400")}
        >
          <Link href="/account" className={cn("transition-colors", isDark ? "hover:text-gray-300" : "hover:text-gray-600")}>
            {t.account.account}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/account/bookings" className={cn("transition-colors", isDark ? "hover:text-gray-300" : "hover:text-gray-600")}>
            {t.account.bookings}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className={cn("font-mono", isDark ? "text-gray-300" : "text-gray-600")}>{booking.id}</span>
        </motion.div>

        {/* Status Banner */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className={cn(
            "flex items-center justify-between rounded-xl border p-4",
            status.bg
          )}
        >
          <div className="flex items-center gap-3">
            <StatusIcon status={booking.status} />
            <div>
              <p className={cn("font-semibold", isDark ? "text-white" : "text-gray-900")}>{status.label}</p>
              <p className={cn("text-xs font-mono", isDark ? "text-gray-400" : "text-gray-500")}>{booking.id}</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.back()}
            className={cn("transition-colors", isDark ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-gray-900")}
          >
            <ArrowLeft className="h-4 w-4" />
            {t.account.back}
          </Button>
        </motion.div>

        {/* Car Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardContent className="flex flex-col sm:flex-row gap-5">
              <div className={cn("relative w-full sm:w-56 h-40 rounded-xl overflow-hidden flex-shrink-0", isDark ? "bg-white/5 border border-white/10" : "bg-gray-100 border border-gray-200")}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Car className={cn("h-12 w-12", isDark ? "text-gray-600" : "text-gray-400")} />
                </div>
              </div>
              <div className="flex-1 space-y-2">
                <h2 className={cn("text-xl font-bold", isDark ? "text-white" : "text-gray-900")}>
                  {booking.vehicle.name}
                </h2>
                <div className={cn("flex flex-wrap items-center gap-3 text-sm", isDark ? "text-gray-400" : "text-gray-500")}>
                  <span className={cn("px-2.5 py-1 rounded-lg text-xs font-medium", isDark ? "bg-white/5 border border-white/10" : "bg-gray-100 border border-gray-200")}>
                    {booking.vehicle.year}
                  </span>
                  <span className={cn("px-2.5 py-1 rounded-lg text-xs font-medium", isDark ? "bg-white/5 border border-white/10" : "bg-gray-100 border border-gray-200")}>
                    {booking.vehicle.category}
                  </span>
                  <span className={cn("px-2.5 py-1 rounded-lg text-xs font-medium", isDark ? "bg-white/5 border border-white/10" : "bg-gray-100 border border-gray-200")}>
                    {booking.vehicle.transmission}
                  </span>
                  <span className={cn("px-2.5 py-1 rounded-lg text-xs font-medium", isDark ? "bg-white/5 border border-white/10" : "bg-gray-100 border border-gray-200")}>
                    {booking.vehicle.fuelType}
                  </span>
                  <span className={cn("px-2.5 py-1 rounded-lg text-xs font-medium", isDark ? "bg-white/5 border border-white/10" : "bg-gray-100 border border-gray-200")}>
                    {booking.vehicle.seats} {t.account.seats}
                  </span>
                </div>
                <p className={cn("text-sm", isDark ? "text-gray-500" : "text-gray-400")}>
                  {t.account.dailyRate}:{" "}
                  <span className={cn("font-semibold", isDark ? "text-white" : "text-gray-900")}>
                    {formatPrice(booking.vehicle.dailyRate)}/day
                  </span>
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Rental Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Calendar className="h-4 w-4 text-lion" />
                  {t.account.rentalDetails}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className={cn("text-xs uppercase tracking-wider font-medium", isDark ? "text-gray-500" : "text-gray-400")}>
                      {t.account.pickupDate}
                    </p>
                    <p className={cn("text-sm font-medium", isDark ? "text-white" : "text-gray-900")}>
                      {formatDateShort(booking.rental.pickupDate)}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className={cn("text-xs uppercase tracking-wider font-medium", isDark ? "text-gray-500" : "text-gray-400")}>
                      {t.account.returnDate}
                    </p>
                    <p className={cn("text-sm font-medium", isDark ? "text-white" : "text-gray-900")}>
                      {formatDateShort(booking.rental.returnDate)}
                    </p>
                  </div>
                  <div className="col-span-2 space-y-1">
                    <p className={cn("text-xs uppercase tracking-wider font-medium", isDark ? "text-gray-500" : "text-gray-400")}>
                      {t.account.pickupLocation}
                    </p>
                    <p className={cn("text-sm font-medium flex items-center gap-1.5", isDark ? "text-white" : "text-gray-900")}>
                      <MapPin className="h-3.5 w-3.5 text-lion/70" />
                      {booking.rental.pickupLocation}
                    </p>
                  </div>
                  <div className="col-span-2 space-y-1">
                    <p className={cn("text-xs uppercase tracking-wider font-medium", isDark ? "text-gray-500" : "text-gray-400")}>
                      {t.account.returnLocation}
                    </p>
                    <p className={cn("text-sm font-medium flex items-center gap-1.5", isDark ? "text-white" : "text-gray-900")}>
                      <MapPin className="h-3.5 w-3.5 text-lion/70" />
                      {booking.rental.returnLocation}
                    </p>
                  </div>
                </div>
                <div className={cn("pt-2 border-t", isDark ? "border-white/10" : "border-black/10")}>
                  <div className="flex items-center justify-between">
                    <span className={cn("text-sm", isDark ? "text-gray-400" : "text-gray-500")}>{t.account.totalDuration}</span>
                    <span className={cn("text-sm font-semibold", isDark ? "text-white" : "text-gray-900")}>
                      {booking.rental.days} days
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Price Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <CreditCard className="h-4 w-4 text-lion" />
                  {t.account.priceBreakdown}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <PriceLine
                  isDark={isDark}
                  label={`${t.account.basePrice} (${booking.rental.days} days × ${formatPrice(booking.vehicle.dailyRate)})`}
                  value={booking.pricing.basePrice}
                />
                <PriceLine
                  isDark={isDark}
                  label={t.account.comprehensiveInsurance}
                  value={booking.pricing.insurance}
                />
                {booking.pricing.deliveryFee > 0 && (
                  <PriceLine isDark={isDark} label={t.account.deliveryFee} value={booking.pricing.deliveryFee} />
                )}
                {booking.pricing.discount > 0 && (
                  <PriceLine
                    isDark={isDark}
                    label={t.account.discount}
                    value={-booking.pricing.discount}
                    className="text-emerald-400"
                  />
                )}
                <PriceLine isDark={isDark} label={t.account.tax} value={booking.pricing.tax} />
                <div className={cn("pt-3 border-t flex items-center justify-between", isDark ? "border-white/10" : "border-black/10")}>
                  <span className={cn("text-sm font-semibold", isDark ? "text-white" : "text-gray-900")}>{t.account.total}</span>
                  <span className="text-lg font-bold text-lion">
                    {formatPrice(booking.pricing.total)}
                  </span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Customer Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <User className="h-4 w-4 text-lion" />
                {t.account.customerInfo}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className={cn("flex items-center gap-3 p-3 rounded-xl", isDark ? "bg-white/5 border border-white/10" : "bg-gray-50 border border-gray-200")}>
                  <User className={cn("h-4 w-4", isDark ? "text-gray-500" : "text-gray-400")} />
                  <div>
                    <p className={cn("text-xs", isDark ? "text-gray-500" : "text-gray-400")}>{t.auth.fullName}</p>
                    <p className={cn("text-sm font-medium", isDark ? "text-white" : "text-gray-900")}>{booking.customer.name}</p>
                  </div>
                </div>
                <div className={cn("flex items-center gap-3 p-3 rounded-xl", isDark ? "bg-white/5 border border-white/10" : "bg-gray-50 border border-gray-200")}>
                  <Mail className={cn("h-4 w-4", isDark ? "text-gray-500" : "text-gray-400")} />
                  <div>
                    <p className={cn("text-xs", isDark ? "text-gray-500" : "text-gray-400")}>{t.auth.email}</p>
                    <p className={cn("text-sm font-medium", isDark ? "text-white" : "text-gray-900")}>{booking.customer.email}</p>
                  </div>
                </div>
                <div className={cn("flex items-center gap-3 p-3 rounded-xl", isDark ? "bg-white/5 border border-white/10" : "bg-gray-50 border border-gray-200")}>
                  <Phone className={cn("h-4 w-4", isDark ? "text-gray-500" : "text-gray-400")} />
                  <div>
                    <p className={cn("text-xs", isDark ? "text-gray-500" : "text-gray-400")}>{t.auth.phone}</p>
                    <p className={cn("text-sm font-medium", isDark ? "text-white" : "text-gray-900")}>{booking.customer.phone}</p>
                  </div>
                </div>
                <div className={cn("flex items-center gap-3 p-3 rounded-xl", isDark ? "bg-white/5 border border-white/10" : "bg-gray-50 border border-gray-200")}>
                  <FileText className={cn("h-4 w-4", isDark ? "text-gray-500" : "text-gray-400")} />
                  <div>
                    <p className={cn("text-xs", isDark ? "text-gray-500" : "text-gray-400")}>{t.account.bookingRef}</p>
                    <p className={cn("text-sm font-medium font-mono", isDark ? "text-white" : "text-gray-900")}>
                      {booking.customer.licenseNumber}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Clock className="h-4 w-4 text-lion" />
                {t.account.timeline}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative ml-1 space-y-0">
                {timeline.map((event, index) => {
                  const isLast = index === timeline.length - 1;
                  return (
                    <div key={index} className="relative flex gap-4 pb-6 last:pb-0">
                      {/* Vertical line */}
                      {!isLast && (
                        <div className={cn("absolute left-[11px] top-6 bottom-0 w-px", isDark ? "bg-white/10" : "bg-black/10")} />
                      )}
                      {/* Dot */}
                      <div className="relative z-10 flex-shrink-0 mt-0.5">
                        <div
                          className={cn(
                            "w-6 h-6 rounded-full flex items-center justify-center",
                            isDark ? "bg-white/10 border-2 border-white/10" : "bg-gray-100 border-2 border-gray-200"
                          )}
                        >
                          <event.icon className={cn("h-3 w-3", event.color)} />
                        </div>
                      </div>
                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className={cn("text-sm font-semibold", isDark ? "text-white" : "text-gray-900")}>
                              {event.status}
                            </p>
                            <p className={cn("text-xs mt-0.5", isDark ? "text-gray-500" : "text-gray-400")}>
                              {event.description}
                            </p>
                          </div>
                          <span className={cn("text-xs whitespace-nowrap", isDark ? "text-gray-500" : "text-gray-400")}>
                            {new Date(event.date).toLocaleDateString("en-GB", {
                              month: "short",
                              day: "numeric",
                            })}{" "}
                            {new Date(event.date).toLocaleTimeString("en-GB", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <Card>
            <CardContent>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                {booking.status === "active" || booking.status === "upcoming" ? (
                  <Button
                    variant="danger"
                    size="md"
                    onClick={() => setShowCancelModal(true)}
                  >
                    <XCircle className="h-4 w-4" />
                    {t.account.cancelBooking}
                  </Button>
                ) : null}
                <Button variant="secondary" size="md" onClick={handlePrint}>
                  <Printer className="h-4 w-4" />
                  {t.account.printDetails}
                </Button>
                <a
                  href={`https://wa.me/971501234567?text=Hi, I need help with booking ${booking.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex items-center justify-center gap-2 h-10 px-5 text-sm font-medium rounded-xl transition-all duration-200",
                    "bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] hover:bg-[#25D366]/20"
                  )}
                >
                  <MessageCircle className="h-4 w-4" />
                  {t.account.contactWhatsApp}
                </a>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Safety Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className={cn("flex items-start gap-3 p-4 rounded-xl text-sm", isDark ? "bg-lion/5 border border-lion/10 text-gray-400" : "bg-lion/5 border border-lion/10 text-gray-500")}
        >
          <Shield className="h-5 w-5 text-lion/60 flex-shrink-0 mt-0.5" />
          <p>
            {t.account.safetyNoteDesc}
          </p>
        </motion.div>
      </div>

      {/* Cancel Confirmation Modal */}
      <Modal
        isOpen={showCancelModal}
        onClose={() => setShowCancelModal(false)}
        title={t.account.cancelBooking}
        size="sm"
      >
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-red-500/10 border border-red-500/20">
            <AlertCircle className="h-5 w-5 text-red-400 flex-shrink-0" />
            <p className="text-sm text-red-300">
              {t.account.cancelWarning}
            </p>
          </div>
          <p className={cn("text-sm", isDark ? "text-gray-400" : "text-gray-500")}>
            {t.account.cancelConfirm}{" "}
            <span className={cn("font-mono font-semibold", isDark ? "text-white" : "text-gray-900")}>{booking.id}</span> for{" "}
            <span className={cn("font-semibold", isDark ? "text-white" : "text-gray-900")}>{booking.vehicle.name}</span>?
          </p>
          <div className="flex gap-3 justify-end pt-2">
            <Button
              variant="secondary"
              size="md"
              onClick={() => setShowCancelModal(false)}
            >
              {t.account.keepBooking}
            </Button>
            <Button variant="danger" size="md" onClick={handleCancelBooking}>
              {t.account.yesCancelBooking}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

function StatusIcon({ status }: { status: string }) {
  switch (status) {
    case "active":
      return <CheckCircle2 className="h-5 w-5 text-emerald-400" />;
    case "upcoming":
      return <Clock className="h-5 w-5 text-blue-400" />;
    case "completed":
      return <CheckCircle2 className="h-5 w-5 text-gray-400" />;
    case "cancelled":
      return <XCircle className="h-5 w-5 text-red-400" />;
    default:
      return <Clock className="h-5 w-5 text-gray-400" />;
  }
}

function PriceLine({
  label,
  value,
  className,
  isDark,
}: {
  label: string;
  value: number;
  className?: string;
  isDark: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className={cn("text-sm", isDark ? "text-gray-400" : "text-gray-500")}>{label}</span>
      <span className={cn("text-sm font-medium", className || (isDark ? "text-gray-200" : "text-gray-700"))}>
        {value < 0 ? `- ${formatPrice(Math.abs(value))}` : formatPrice(value)}
      </span>
    </div>
  );
}
