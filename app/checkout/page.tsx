"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Car,
  MapPin,
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  CreditCard,
  Shield,
  ChevronRight,
  Check,
  Loader2,
  Plus,
  Minus,
  MessageCircle,
} from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";
import { useRouter } from "next/navigation";
import { LOCATIONS } from "@/lib/constants";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

const MOCK_CAR = {
  name: "BMW M4 Competition",
  category: "Sports",
  dailyPrice: 800,
  seats: 4,
  transmission: "Automatic",
  fuel: "Petrol",
};

const SERVICES_LIST = [
  { key: "additionalDriver" as const, price: 50, unit: "day", icon: User },
  { key: "childSeat" as const, price: 30, unit: "day", icon: Shield },
  { key: "gps" as const, price: 20, unit: "day", icon: MapPin },
  { key: "insuranceUpgrade" as const, price: 40, unit: "day", icon: Shield },
  { key: "hotelDelivery" as const, price: 100, unit: "flat", icon: Car },
  { key: "airportDelivery" as const, price: 150, unit: "flat", icon: MapPin },
];

type ServiceKey = "additionalDriver" | "childSeat" | "gps" | "insuranceUpgrade" | "hotelDelivery" | "airportDelivery";

interface Services {
  additionalDriver: boolean;
  childSeat: boolean;
  gps: boolean;
  insuranceUpgrade: boolean;
  hotelDelivery: boolean;
  airportDelivery: boolean;
}

function generateRef(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "LCR-";
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

function calculateDays(pickupDate: string, returnDate: string): number {
  if (!pickupDate || !returnDate) return 0;
  const pickup = new Date(pickupDate);
  const ret = new Date(returnDate);
  const diff = ret.getTime() - pickup.getTime();
  return Math.max(Math.ceil(diff / (1000 * 60 * 60 * 24)), 0);
}

function formatDateTime(date: string, time: string, locale: string): string {
  if (!date) return "--";
  const d = new Date(`${date}T${time || "10:00"}`);
  return d.toLocaleDateString(locale, {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  }) + ` at ${time || "10:00"}`;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { addToast } = useToast();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { t, locale } = useI18n();
  const [isProcessing, setIsProcessing] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [bookingRef, setBookingRef] = useState("");
  const [promoApplied, setPromoApplied] = useState<boolean | null>(null);
  const [promoDiscount, setPromoDiscount] = useState(0);

  const [services, setServices] = useState<Services>({
    additionalDriver: false,
    childSeat: false,
    gps: false,
    insuranceUpgrade: false,
    hotelDelivery: false,
    airportDelivery: false,
  });

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    country: "UAE",
    pickupLocation: LOCATIONS[0],
    dropoffLocation: LOCATIONS[0],
    pickupDate: "",
    pickupTime: "10:00",
    returnDate: "",
    returnTime: "10:00",
    promoCode: "",
    specialRequests: "",
    termsAccepted: false,
  });

  const days = calculateDays(form.pickupDate, form.returnDate);
  const basePrice = days * MOCK_CAR.dailyPrice;

  const servicesCost = (() => {
    let cost = 0;
    if (services.additionalDriver) cost += 50 * days;
    if (services.childSeat) cost += 30 * days;
    if (services.gps) cost += 20 * days;
    if (services.insuranceUpgrade) cost += 40 * days;
    return cost;
  })();

  const deliveryFee = (() => {
    let fee = 0;
    if (services.hotelDelivery) fee += 100;
    if (services.airportDelivery) fee += 150;
    return fee;
  })();

  const subtotal = basePrice + servicesCost + deliveryFee - promoDiscount;
  const tax = Math.round(subtotal * 0.05);
  const securityDeposit = 3000;
  const total = subtotal + tax;

  const updateForm = (field: string, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const toggleService = (key: ServiceKey) => {
    if (key === "hotelDelivery" && services.airportDelivery) {
      setServices((prev) => ({ ...prev, airportDelivery: false }));
    }
    if (key === "airportDelivery" && services.hotelDelivery) {
      setServices((prev) => ({ ...prev, hotelDelivery: false }));
    }
    setServices((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleApplyPromo = () => {
    if (!form.promoCode.trim()) {
      addToast("Please enter a promo code", "error");
      return;
    }
    const code = form.promoCode.trim().toUpperCase();
    if (code === "LION10") {
      setPromoDiscount(Math.round(basePrice * 0.1));
      setPromoApplied(true);
      addToast("Promo code applied! 10% discount", "success");
    } else if (code === "WELCOME50") {
      setPromoDiscount(50);
      setPromoApplied(true);
      addToast("Promo code applied! AED 50 off", "success");
    } else {
      setPromoDiscount(0);
      setPromoApplied(false);
      addToast("Invalid promo code", "error");
    }
  };

  const validateForm = (): boolean => {
    if (!form.fullName.trim()) {
      addToast("Please enter your full name", "error");
      return false;
    }
    if (!form.email.trim() || !form.email.includes("@")) {
      addToast("Please enter a valid email", "error");
      return false;
    }
    if (!form.phone.trim()) {
      addToast("Please enter your phone number", "error");
      return false;
    }
    if (!form.pickupDate) {
      addToast("Please select a pickup date", "error");
      return false;
    }
    if (!form.returnDate) {
      addToast("Please select a return date", "error");
      return false;
    }
    if (days < 1) {
      addToast("Return date must be after pickup date", "error");
      return false;
    }
    if (!form.termsAccepted) {
      addToast("Please accept the terms and conditions", "error");
      return false;
    }
    return true;
  };

  const handleConfirmBooking = async () => {
    if (!validateForm()) return;
    setIsProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 2500));
    const ref = generateRef();
    setBookingRef(ref);
    setIsProcessing(false);
    setShowConfirmation(true);
    addToast("Booking confirmed successfully!", "success");
  };

  const today = new Date().toISOString().split("T")[0];

  const serviceLabels: Record<string, string> = {
    additionalDriver: t.checkout.additionalDriver,
    childSeat: t.checkout.childSeat,
    gps: t.checkout.gps,
    insuranceUpgrade: t.checkout.insurance,
    hotelDelivery: "Hotel Delivery",
    airportDelivery: "Airport Delivery",
  };

  return (
    <div className={cn("min-h-screen pt-24 pb-16", isDark ? "bg-dark" : "bg-gray-50")}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <Car className="w-8 h-8 text-lion" />
            <h1 className={cn("text-3xl sm:text-4xl font-bold", isDark ? "text-white" : "text-gray-900")}>
              {t.checkout.bookingTitle} <span className="gradient-text">Booking</span>
            </h1>
          </div>
          <p className={cn("ml-11", isDark ? "text-gray-400" : "text-gray-500")}>{t.checkout.bookingSubtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Rental Information */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-lion/20 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-lion" />
                </div>
                <h2 className={cn("text-xl font-semibold", isDark ? "text-white" : "text-gray-900")}>{t.checkout.rentalInfo}</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={cn("block text-sm font-medium mb-2", isDark ? "text-gray-300" : "text-gray-600")}>{t.checkout.pickupLocation}</label>
                  <div className="relative">
                    <MapPin className={cn("absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4", isDark ? "text-gray-500" : "text-gray-400")} />
                    <select value={form.pickupLocation} onChange={(e) => updateForm("pickupLocation", e.target.value)} className={cn("w-full pl-10 pr-4 py-3 rounded-xl focus:border-lion focus:ring-1 focus:ring-lion transition-colors appearance-none cursor-pointer", isDark ? "bg-dark-surface border border-dark-border text-white" : "bg-white border border-gray-200 text-gray-900")}>
                      {LOCATIONS.map((loc) => (<option key={loc} value={loc}>{loc}</option>))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className={cn("block text-sm font-medium mb-2", isDark ? "text-gray-300" : "text-gray-600")}>{t.checkout.dropoffLocation}</label>
                  <div className="relative">
                    <MapPin className={cn("absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4", isDark ? "text-gray-500" : "text-gray-400")} />
                    <select value={form.dropoffLocation} onChange={(e) => updateForm("dropoffLocation", e.target.value)} className={cn("w-full pl-10 pr-4 py-3 rounded-xl focus:border-lion focus:ring-1 focus:ring-lion transition-colors appearance-none cursor-pointer", isDark ? "bg-dark-surface border border-dark-border text-white" : "bg-white border border-gray-200 text-gray-900")}>
                      {LOCATIONS.map((loc) => (<option key={loc} value={loc}>{loc}</option>))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className={cn("block text-sm font-medium mb-2", isDark ? "text-gray-300" : "text-gray-600")}>{t.checkout.pickupDate}</label>
                  <div className="relative">
                    <Calendar className={cn("absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4", isDark ? "text-gray-500" : "text-gray-400")} />
                    <input type="date" value={form.pickupDate} min={today} onChange={(e) => updateForm("pickupDate", e.target.value)} className={cn("w-full pl-10 pr-4 py-3 rounded-xl focus:border-lion focus:ring-1 focus:ring-lion transition-colors", isDark ? "bg-dark-surface border border-dark-border text-white [color-scheme:dark]" : "bg-white border border-gray-200 text-gray-900 [color-scheme:light]")} />
                  </div>
                </div>

                <div>
                  <label className={cn("block text-sm font-medium mb-2", isDark ? "text-gray-300" : "text-gray-600")}>{t.checkout.pickupTime}</label>
                  <div className="relative">
                    <Clock className={cn("absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4", isDark ? "text-gray-500" : "text-gray-400")} />
                    <input type="time" value={form.pickupTime} onChange={(e) => updateForm("pickupTime", e.target.value)} className={cn("w-full pl-10 pr-4 py-3 rounded-xl focus:border-lion focus:ring-1 focus:ring-lion transition-colors", isDark ? "bg-dark-surface border border-dark-border text-white [color-scheme:dark]" : "bg-white border border-gray-200 text-gray-900 [color-scheme:light]")} />
                  </div>
                </div>

                <div>
                  <label className={cn("block text-sm font-medium mb-2", isDark ? "text-gray-300" : "text-gray-600")}>{t.checkout.returnDate}</label>
                  <div className="relative">
                    <Calendar className={cn("absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4", isDark ? "text-gray-500" : "text-gray-400")} />
                    <input type="date" value={form.returnDate} min={form.pickupDate || today} onChange={(e) => updateForm("returnDate", e.target.value)} className={cn("w-full pl-10 pr-4 py-3 rounded-xl focus:border-lion focus:ring-1 focus:ring-lion transition-colors", isDark ? "bg-dark-surface border border-dark-border text-white [color-scheme:dark]" : "bg-white border border-gray-200 text-gray-900 [color-scheme:light]")} />
                  </div>
                </div>

                <div>
                  <label className={cn("block text-sm font-medium mb-2", isDark ? "text-gray-300" : "text-gray-600")}>{t.checkout.returnTime}</label>
                  <div className="relative">
                    <Clock className={cn("absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4", isDark ? "text-gray-500" : "text-gray-400")} />
                    <input type="time" value={form.returnTime} onChange={(e) => updateForm("returnTime", e.target.value)} className={cn("w-full pl-10 pr-4 py-3 rounded-xl focus:border-lion focus:ring-1 focus:ring-lion transition-colors", isDark ? "bg-dark-surface border border-dark-border text-white [color-scheme:dark]" : "bg-white border border-gray-200 text-gray-900 [color-scheme:light]")} />
                  </div>
                </div>
              </div>

              {days > 0 && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-4 p-4 rounded-xl bg-lion/10 border border-lion/20">
                  <div className="flex items-center gap-2 text-lion">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm font-medium">
                      {t.checkout.duration}: {days} {days === 1 ? "day" : "days"} — {formatDateTime(form.pickupDate, form.pickupTime, locale)} to {formatDateTime(form.returnDate, form.returnTime, locale)}
                    </span>
                  </div>
                </motion.div>
              )}
            </motion.div>

            {/* Customer Information */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-lion/20 flex items-center justify-center">
                  <User className="w-5 h-5 text-lion" />
                </div>
                <h2 className={cn("text-xl font-semibold", isDark ? "text-white" : "text-gray-900")}>{t.checkout.customerInfo}</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className={cn("block text-sm font-medium mb-2", isDark ? "text-gray-300" : "text-gray-600")}>{t.checkout.fullName}</label>
                  <div className="relative">
                    <User className={cn("absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4", isDark ? "text-gray-500" : "text-gray-400")} />
                    <input type="text" value={form.fullName} onChange={(e) => updateForm("fullName", e.target.value)} placeholder={t.checkout.fullName} className={cn("w-full pl-10 pr-4 py-3 rounded-xl focus:border-lion focus:ring-1 focus:ring-lion transition-colors", isDark ? "bg-dark-surface border border-dark-border text-white placeholder:text-gray-600" : "bg-white border border-gray-200 text-gray-900 placeholder:text-gray-400")} />
                  </div>
                </div>

                <div>
                  <label className={cn("block text-sm font-medium mb-2", isDark ? "text-gray-300" : "text-gray-600")}>{t.checkout.email}</label>
                  <div className="relative">
                    <Mail className={cn("absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4", isDark ? "text-gray-500" : "text-gray-400")} />
                    <input type="email" value={form.email} onChange={(e) => updateForm("email", e.target.value)} placeholder="your@email.com" className={cn("w-full pl-10 pr-4 py-3 rounded-xl focus:border-lion focus:ring-1 focus:ring-lion transition-colors", isDark ? "bg-dark-surface border border-dark-border text-white placeholder:text-gray-600" : "bg-white border border-gray-200 text-gray-900 placeholder:text-gray-400")} />
                  </div>
                </div>

                <div>
                  <label className={cn("block text-sm font-medium mb-2", isDark ? "text-gray-300" : "text-gray-600")}>{t.checkout.phone}</label>
                  <div className="relative">
                    <Phone className={cn("absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4", isDark ? "text-gray-500" : "text-gray-400")} />
                    <input type="tel" value={form.phone} onChange={(e) => updateForm("phone", e.target.value)} placeholder="+971 50 123 4567" className={cn("w-full pl-10 pr-4 py-3 rounded-xl focus:border-lion focus:ring-1 focus:ring-lion transition-colors", isDark ? "bg-dark-surface border border-dark-border text-white placeholder:text-gray-600" : "bg-white border border-gray-200 text-gray-900 placeholder:text-gray-400")} />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className={cn("block text-sm font-medium mb-2", isDark ? "text-gray-300" : "text-gray-600")}>{t.checkout.country}</label>
                  <div className="relative">
                    <input type="text" value={form.country} onChange={(e) => updateForm("country", e.target.value)} className={cn("w-full px-4 py-3 rounded-xl focus:border-lion focus:ring-1 focus:ring-lion transition-colors", isDark ? "bg-dark-surface border border-dark-border text-white" : "bg-white border border-gray-200 text-gray-900")} />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Optional Services */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-lion/20 flex items-center justify-center">
                  <Plus className="w-5 h-5 text-lion" />
                </div>
                <h2 className={cn("text-xl font-semibold", isDark ? "text-white" : "text-gray-900")}>{t.checkout.optionalServices}</h2>
              </div>

              <div className="space-y-3">
                {SERVICES_LIST.map((svc) => {
                  const isActive = services[svc.key];
                  const Icon = svc.icon;
                  return (
                    <button key={svc.key} onClick={() => toggleService(svc.key)} className={cn("w-full flex items-center justify-between p-4 rounded-xl border transition-all", isActive ? "bg-lion/10 border-lion/40" : cn(isDark ? "bg-dark-surface border-dark-border hover:border-dark-border/80" : "bg-white border-gray-200 hover:border-gray-300"))}>
                      <div className="flex items-center gap-3">
                        <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center transition-colors", isActive ? "bg-lion/20" : cn(isDark ? "bg-white/5" : "bg-gray-100"))}>
                          <Icon className={cn("w-4 h-4", isActive ? "text-lion" : isDark ? "text-gray-500" : "text-gray-400")} />
                        </div>
                        <div className="text-left">
                          <p className={cn("text-sm font-medium", isDark ? "text-white" : "text-gray-900")}>{serviceLabels[svc.key]}</p>
                          <p className={cn("text-xs", isDark ? "text-gray-500" : "text-gray-400")}>{formatPrice(svc.price, locale)}/{svc.unit}</p>
                        </div>
                      </div>
                      <div className={cn("w-10 h-6 rounded-full flex items-center transition-colors p-0.5", isActive ? "bg-lion justify-end" : cn(isDark ? "bg-dark-border" : "bg-gray-200", "justify-start"))}>
                        <div className="w-5 h-5 rounded-full bg-white shadow-sm" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Promo Code */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-lion/20 flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-lion" />
                </div>
                <h2 className={cn("text-xl font-semibold", isDark ? "text-white" : "text-gray-900")}>{t.checkout.promoCodeSection}</h2>
              </div>

              <div className="flex gap-3">
                <input type="text" value={form.promoCode} onChange={(e) => { updateForm("promoCode", e.target.value); setPromoApplied(null); setPromoDiscount(0); }} placeholder={t.checkout.promoCode} className={cn("flex-1 px-4 py-3 rounded-xl focus:border-lion focus:ring-1 focus:ring-lion transition-colors uppercase tracking-wider", isDark ? "bg-dark-surface border border-dark-border text-white placeholder:text-gray-600" : "bg-white border border-gray-200 text-gray-900 placeholder:text-gray-400")} />
                <button onClick={handleApplyPromo} className="px-6 py-3 bg-lion hover:bg-lion-light text-white rounded-xl font-medium transition-colors">
                  {t.checkout.apply}
                </button>
              </div>

              {promoApplied === true && (
                <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="mt-3 flex items-center gap-2 text-green-400 text-sm">
                  <Check className="w-4 h-4" />
                  <span>{t.checkout.promoSave} {formatPrice(promoDiscount, locale)}</span>
                </motion.div>
              )}
              {promoApplied === false && (
                <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="mt-3 flex items-center gap-2 text-red-400 text-sm">
                  <span>{t.checkout.promoInvalid}</span>
                </motion.div>
              )}
            </motion.div>

            {/* Special Requests */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="glass rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-lion/20 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-lion" />
                </div>
                <h2 className={cn("text-xl font-semibold", isDark ? "text-white" : "text-gray-900")}>{t.checkout.specialRequests}</h2>
              </div>
              <textarea value={form.specialRequests} onChange={(e) => updateForm("specialRequests", e.target.value)} rows={3} placeholder={t.checkout.specialRequestsPlaceholder} className={cn("w-full px-4 py-3 rounded-xl focus:border-lion focus:ring-1 focus:ring-lion transition-colors resize-none", isDark ? "bg-dark-surface border border-dark-border text-white placeholder:text-gray-600" : "bg-white border border-gray-200 text-gray-900 placeholder:text-gray-400")} />
            </motion.div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="lg:col-span-1">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass rounded-2xl p-6 sticky top-24 space-y-5">
              <h3 className={cn("text-lg font-semibold", isDark ? "text-white" : "text-gray-900")}>{t.checkout.bookingSummary}</h3>

              {/* Car Info */}
              <div className={cn("p-4 rounded-xl", isDark ? "bg-dark-surface border border-dark-border" : "bg-gray-50 border border-gray-200")}>
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-xl bg-lion/10 flex items-center justify-center shrink-0">
                    <Car className="w-7 h-7 text-lion" />
                  </div>
                  <div>
                    <p className={cn("font-semibold text-sm", isDark ? "text-white" : "text-gray-900")}>{MOCK_CAR.name}</p>
                    <p className={cn("text-xs", isDark ? "text-gray-500" : "text-gray-400")}>{MOCK_CAR.category} · {MOCK_CAR.transmission} · {MOCK_CAR.seats} Seats</p>
                  </div>
                </div>
              </div>

              {/* Rental Details */}
              <div className="space-y-3 text-sm">
                <div className={cn("flex justify-between", isDark ? "text-gray-400" : "text-gray-500")}>
                  <span>{t.checkout.pickupLocation}</span>
                  <span className={cn("text-right max-w-[60%]", isDark ? "text-white" : "text-gray-900")}>{form.pickupLocation}</span>
                </div>
                <div className={cn("flex justify-between", isDark ? "text-gray-400" : "text-gray-500")}>
                  <span>{t.checkout.dropoffLocation}</span>
                  <span className={cn("text-right max-w-[60%]", isDark ? "text-white" : "text-gray-900")}>{form.dropoffLocation}</span>
                </div>
                {days > 0 && (
                  <>
                    <div className={cn("flex justify-between", isDark ? "text-gray-400" : "text-gray-500")}>
                      <span>{t.checkout.duration}</span>
                      <span className={isDark ? "text-white" : "text-gray-900"}>{days} {days === 1 ? "day" : "days"}</span>
                    </div>
                    <div className={cn("flex justify-between", isDark ? "text-gray-400" : "text-gray-500")}>
                      <span>{t.checkout.dailyRate}</span>
                      <span className={isDark ? "text-white" : "text-gray-900"}>{formatPrice(MOCK_CAR.dailyPrice, locale)}/day</span>
                    </div>
                  </>
                )}
              </div>

              <div className={cn("border-t", isDark ? "border-dark-border" : "border-gray-200")} />

              {/* Price Breakdown */}
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className={isDark ? "text-gray-400" : "text-gray-500"}>{t.checkout.basePrice}</span>
                  <span className={isDark ? "text-white" : "text-gray-900"}>{days > 0 ? formatPrice(basePrice, locale) : "--"}</span>
                </div>

                {servicesCost > 0 && (
                  <div className="flex justify-between">
                    <span className={isDark ? "text-gray-400" : "text-gray-500"}>{t.checkout.services}</span>
                    <span className={isDark ? "text-white" : "text-gray-900"}>{formatPrice(servicesCost, locale)}</span>
                  </div>
                )}

                {deliveryFee > 0 && (
                  <div className="flex justify-between">
                    <span className={isDark ? "text-gray-400" : "text-gray-500"}>{t.checkout.deliveryFee}</span>
                    <span className={isDark ? "text-white" : "text-gray-900"}>{formatPrice(deliveryFee, locale)}</span>
                  </div>
                )}

                {promoDiscount > 0 && (
                  <div className="flex justify-between text-green-400">
                    <span>{t.checkout.discount}</span>
                    <span>-{formatPrice(promoDiscount, locale)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span className={isDark ? "text-gray-400" : "text-gray-500"}>{t.checkout.tax}</span>
                  <span className={isDark ? "text-white" : "text-gray-900"}>{days > 0 ? formatPrice(tax, locale) : "--"}</span>
                </div>
              </div>

              <div className={cn("border-t", isDark ? "border-dark-border" : "border-gray-200")} />

              {/* Security Deposit */}
              <div className="flex justify-between text-sm">
                <span className={isDark ? "text-gray-400" : "text-gray-500"}>{t.checkout.securityDeposit}</span>
                <span className="text-gold font-medium">{formatPrice(securityDeposit, locale)}</span>
              </div>

              {/* Total */}
              <div className="flex justify-between items-end">
                <span className={cn("font-medium", isDark ? "text-gray-300" : "text-gray-600")}>{t.checkout.total}</span>
                <span className="text-2xl font-bold gradient-text">{days > 0 ? formatPrice(total, locale) : "--"}</span>
              </div>

              {days > 0 && (
                <p className={cn("text-xs", isDark ? "text-gray-500" : "text-gray-400")}>+ {formatPrice(securityDeposit, locale)} {t.checkout.refundableDeposit}</p>
              )}

              {/* Terms */}
              <label className="flex items-start gap-3 cursor-pointer group">
                <div className="relative mt-0.5">
                  <input type="checkbox" checked={form.termsAccepted} onChange={(e) => updateForm("termsAccepted", e.target.checked)} className="sr-only peer" />
                  <div className={cn("w-5 h-5 rounded border-2 flex items-center justify-center transition-all", form.termsAccepted ? "bg-lion border-lion" : cn(isDark ? "border-dark-border group-hover:border-gray-500" : "border-gray-300 group-hover:border-gray-400"))}>
                    {form.termsAccepted && <Check className="w-3 h-3 text-white" />}
                  </div>
                </div>
                <span className={cn("text-xs leading-relaxed", isDark ? "text-gray-400" : "text-gray-500")}>
                  {t.checkout.termsAgree}{" "}
                  <Link href="/terms" className="text-lion hover:text-lion-light underline">Terms &amp; Conditions</Link>
                  {" "}and{" "}
                  <Link href="/privacy" className="text-lion hover:text-lion-light underline">Privacy Policy</Link>
                  . I understand that a security deposit will be held on my card.
                </span>
              </label>

              {/* Confirm Button */}
              <button onClick={handleConfirmBooking} disabled={isProcessing || days < 1} className={cn("w-full py-4 rounded-xl font-semibold text-white transition-all flex items-center justify-center gap-2", isProcessing || days < 1 ? "bg-lion/50 cursor-not-allowed" : "bg-lion hover:bg-lion-light hover:shadow-lg hover:shadow-lion/20")}>
                {isProcessing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    {t.checkout.processingPayment}
                  </>
                ) : (
                  <>
                    {t.checkout.confirmAndPay} {days > 0 ? formatPrice(total, locale) : ""}
                    <ChevronRight className="w-5 h-5" />
                  </>
                )}
              </button>

              <div className={cn("flex items-center justify-center gap-2 text-xs", isDark ? "text-gray-500" : "text-gray-400")}>
                <Shield className="w-3.5 h-3.5" />
                <span>{t.checkout.secureSsl}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => { setShowConfirmation(false); router.push("/"); }} />
          <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ type: "spring", damping: 25 }} className="relative glass rounded-2xl p-8 max-w-md w-full text-center space-y-6">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring", damping: 15 }} className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto">
              <Check className="w-10 h-10 text-green-400" />
            </motion.div>

            <div>
              <h3 className={cn("text-2xl font-bold mb-2", isDark ? "text-white" : "text-gray-900")}>{t.checkout.bookingConfirmed}</h3>
              <p className={isDark ? "text-gray-400" : "text-gray-500"}>{t.checkout.bookingSubtitle}</p>
            </div>

            <div className={cn("p-4 rounded-xl text-left space-y-3", isDark ? "bg-dark-surface border border-dark-border" : "bg-gray-50 border border-gray-200")}>
              <div className="flex justify-between items-center">
                <span className={cn("text-sm", isDark ? "text-gray-400" : "text-gray-500")}>{t.checkout.bookingRef}</span>
                <span className="font-mono font-bold text-lion text-lg">{bookingRef}</span>
              </div>
              <div className={cn("border-t", isDark ? "border-dark-border" : "border-gray-200")} />
              <div className="flex justify-between text-sm">
                <span className={isDark ? "text-gray-400" : "text-gray-500"}>{t.checkout.vehicle}</span>
                <span className={isDark ? "text-white" : "text-gray-900"}>{MOCK_CAR.name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className={isDark ? "text-gray-400" : "text-gray-500"}>{t.checkout.duration}</span>
                <span className={isDark ? "text-white" : "text-gray-900"}>{days} {days === 1 ? "day" : "days"}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className={isDark ? "text-gray-400" : "text-gray-500"}>{t.checkout.pickupLocation}</span>
                <span className={isDark ? "text-white" : "text-gray-900"}>{form.pickupLocation}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className={isDark ? "text-gray-400" : "text-gray-500"}>{t.checkout.dropoffLocation}</span>
                <span className={isDark ? "text-white" : "text-gray-900"}>{form.dropoffLocation}</span>
              </div>
              <div className={cn("border-t", isDark ? "border-dark-border" : "border-gray-200")} />
              <div className="flex justify-between text-sm font-semibold">
                <span className={isDark ? "text-gray-300" : "text-gray-600"}>{t.checkout.totalPaid}</span>
                <span className="gradient-text">{formatPrice(total, locale)}</span>
              </div>
            </div>

            <p className={cn("text-xs", isDark ? "text-gray-500" : "text-gray-400")}>{t.checkout.confirmationEmail} {form.email || "your email"}</p>

            <div className="flex gap-3">
              <Link href="/" className={cn("flex-1 py-3 rounded-xl border text-sm font-medium text-center transition-colors", isDark ? "border-dark-border text-gray-300 hover:bg-dark-surface" : "border-gray-200 text-gray-600 hover:bg-gray-50")}>
                {t.checkout.backToHome}
              </Link>
              <button onClick={() => { setShowConfirmation(false); router.push("/"); }} className="flex-1 py-3 rounded-xl bg-lion hover:bg-lion-light text-white transition-colors text-sm font-medium">
                {t.checkout.done}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
