"use client";

import { use, useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Star,
  Fuel,
  Settings2,
  Users,
  Gauge,
  MapPin,
  Shield,
  Clock,
  Calendar,
  ChevronRight,
  Check,
  MessageCircle,
  ArrowLeft,
} from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import { CATEGORIES, LOCATIONS } from "@/lib/constants";

/* -------------------------------------------------------------------------- */
/*                              MOCK DATA                                     */
/* -------------------------------------------------------------------------- */

const MOCK_CAR = {
  id: "bmw-m4-comp-001",
  slug: "bmw-m4-competition-2024",
  brand: "BMW",
  model: "M4 Competition",
  year: 2024,
  category: "Sports",
  categorySlug: "sports",
  featured: true,
  isLuxury: true,
  rating: 4.8,
  reviewCount: 124,
  dailyPrice: 1200,
  weeklyPrice: 7500,
  monthlyPrice: 28000,
  images: [
    "/cars/bmw-m4-competition-1.jpg",
    "/cars/bmw-m4-competition-2.jpg",
    "/cars/bmw-m4-competition-3.jpg",
    "/cars/bmw-m4-competition-4.jpg",
    "/cars/bmw-m4-competition-5.jpg",
  ],
  specs: {
    engine: "3.0L Twin-Turbo I6",
    horsepower: 503,
    torque: "650 Nm",
    transmission: "Automatic",
    fuelType: "Petrol",
    seats: 4,
    doors: 2,
    driveType: "RWD",
    mileage: "Unlimited",
    topSpeed: "290 km/h",
    acceleration: "3.9s (0-100 km/h)",
  },
  features: [
    { name: "Apple CarPlay", enabled: true },
    { name: "Android Auto", enabled: true },
    { name: "Bluetooth", enabled: true },
    { name: "GPS Navigation", enabled: true },
    { name: "Leather Seats", enabled: true },
    { name: "Parking Sensors", enabled: true },
    { name: "Rear Camera", enabled: true },
    { name: "Cruise Control", enabled: true },
    { name: "Sunroof", enabled: false },
    { name: "Wireless Charging", enabled: true },
    { name: "Heated Seats", enabled: true },
    { name: "Ventilated Seats", enabled: false },
    { name: "Premium Sound", enabled: true },
    { name: "Ambient Lighting", enabled: true },
    { name: "Keyless Entry", enabled: true },
    { name: "Push Button Start", enabled: true },
    { name: "Lane Assist", enabled: true },
    { name: "Blind Spot Monitor", enabled: true },
    { name: "360 Camera", enabled: true },
    { name: "Adaptive Cruise", enabled: true },
  ],
  rentalConditions: {
    insurance: "Comprehensive insurance included with AED 3,000 excess",
    deposit: "AED 5,000 refundable security deposit required",
    mileage: "Unlimited mileage on all rental periods",
    cancellation: "Free cancellation up to 24 hours before pickup",
    minimumAge: "21 years",
    documents: "Valid driving license + Emirates ID or passport",
  },
  description:
    "Experience the raw power and precision of the BMW M4 Competition. With its twin-turbocharged inline-six engine producing 503 horsepower, this sports coupe delivers an adrenaline-pumping driving experience on Dubai's open roads. Perfect for enthusiasts who demand the best.",
};

const MOCK_RELATED_CARS = [
  {
    id: "merc-amg-gt",
    slug: "mercedes-amg-gt-2024",
    brand: "Mercedes-Benz",
    model: "AMG GT",
    year: 2024,
    category: "Sports",
    dailyPrice: 1500,
    images: ["/cars/merc-amg-gt-1.jpg"],
    horsepower: 577,
    transmission: "Automatic",
    fuelType: "Petrol",
    seats: 2,
    featured: false,
    isLuxury: true,
  },
  {
    id: "audi-rs5",
    slug: "audi-rs5-sportback-2024",
    brand: "Audi",
    model: "RS5 Sportback",
    year: 2024,
    category: "Sports",
    dailyPrice: 1100,
    images: ["/cars/audi-rs5-1.jpg"],
    horsepower: 444,
    transmission: "Automatic",
    fuelType: "Petrol",
    seats: 5,
    featured: false,
    isLuxury: false,
  },
  {
    id: "porsche-911",
    slug: "porsche-911-carrera-2024",
    brand: "Porsche",
    model: "911 Carrera",
    year: 2024,
    category: "Sports",
    dailyPrice: 1800,
    images: ["/cars/porsche-911-1.jpg"],
    horsepower: 379,
    transmission: "Automatic",
    fuelType: "Petrol",
    seats: 4,
    featured: true,
    isLuxury: true,
  },
];

/* -------------------------------------------------------------------------- */
/*                              FADE-IN VARIANTS                              */
/* -------------------------------------------------------------------------- */

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.45,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  }),
};

/* -------------------------------------------------------------------------- */
/*                              PAGE COMPONENT                                */
/* -------------------------------------------------------------------------- */

export default function CarDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const car = MOCK_CAR;

  /* ── Gallery state ── */
  const [activeImage, setActiveImage] = useState(0);

  /* ── Booking form state ── */
  const [pickupLocation, setPickupLocation] = useState<string>(LOCATIONS[0]);
  const [dropoffLocation, setDropoffLocation] = useState<string>(LOCATIONS[0]);
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [pickupTime, setPickupTime] = useState("10:00");
  const [returnTime, setReturnTime] = useState("10:00");

  const rentalDays = useMemo(() => {
    if (!pickupDate || !returnDate) return 1;
    const diff =
      (new Date(returnDate).getTime() - new Date(pickupDate).getTime()) /
      (1000 * 60 * 60 * 24);
    return Math.max(Math.ceil(diff), 1);
  }, [pickupDate, returnDate]);

  const estimatedTotal = useMemo(() => {
    if (rentalDays >= 30) return car.monthlyPrice;
    if (rentalDays >= 7) return Math.round((car.weeklyPrice / 7) * rentalDays);
    return car.dailyPrice * rentalDays;
  }, [rentalDays]);

  const enabledFeatures = car.features.filter((f) => f.enabled);

  /* ── Placeholder for images ── */
  const imagePlaceholder = (label: string) =>
    `data:image/svg+xml,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800"><rect fill="%23111" width="1200" height="800"/><text fill="%234B5320" font-family="sans-serif" font-size="48" text-anchor="middle" x="600" y="400" dominant-baseline="middle">${label}</text></svg>`
    )}`;

  const mainImageSrc =
    car.images[activeImage] || imagePlaceholder(`${car.brand} ${car.model}`);

  return (
    <main className="min-h-screen bg-dark text-foreground">
      {/* ────────────────────────────── BREADCRUMB ────────────────────────────── */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        custom={0}
        className="border-b border-dark-border"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link
              href="/"
              className="transition-colors hover:text-gray-300"
            >
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              href="/cars"
              className="transition-colors hover:text-gray-300"
            >
              Cars
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-gray-300">
              {car.brand} {car.model}
            </span>
          </nav>
        </div>
      </motion.section>

      {/* ────────────────────────────── MAIN CONTENT ────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-12">
          {/* ======================== LEFT COLUMN ======================== */}
          <div className="flex-1 min-w-0 space-y-10">
            {/* ── Back link ── */}
            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={1}>
              <Link
                href="/cars"
                className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-lion transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to all cars
              </Link>
            </motion.div>

            {/* ── IMAGE GALLERY ── */}
            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={2}>
              {/* Main image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-dark-surface border border-dark-border">
                <Image
                  src={mainImageSrc}
                  alt={`${car.brand} ${car.model} — image ${activeImage + 1}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                  priority
                />
                {/* Badges overlay */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
                  {car.featured && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-gold px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-black shadow-md">
                      <Star className="h-3 w-3 fill-current" />
                      Featured
                    </span>
                  )}
                  {car.isLuxury && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-gold/90 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-black shadow-md backdrop-blur-sm">
                      Luxury
                    </span>
                  )}
                </div>
              </div>

              {/* Thumbnails */}
              <div className="mt-3 grid grid-cols-5 gap-3">
                {car.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={cn(
                      "relative aspect-[16/10] overflow-hidden rounded-lg border-2 transition-all duration-200",
                      i === activeImage
                        ? "border-lion ring-1 ring-lion/50"
                        : "border-dark-border hover:border-gray-600 opacity-60 hover:opacity-100"
                    )}
                  >
                    <Image
                      src={img || imagePlaceholder(`View ${i + 1}`)}
                      alt={`${car.brand} ${car.model} thumbnail ${i + 1}`}
                      fill
                      sizes="120px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </motion.div>

            {/* ── VEHICLE INFO HEADER ── */}
            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={3}>
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-md bg-lion/15 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-lion-light border border-lion/25">
                    {car.category}
                  </span>
                  <div className="flex items-center gap-1 text-gold">
                    <Star className="h-4 w-4 fill-current" />
                    <span className="text-sm font-semibold">{car.rating}</span>
                    <span className="text-xs text-gray-500">
                      ({car.reviewCount} reviews)
                    </span>
                  </div>
                </div>

                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                  {car.brand} {car.model}
                  <span className="ml-3 text-lg font-medium text-gray-500">
                    {car.year}
                  </span>
                </h1>

                <p className="max-w-2xl text-gray-400 leading-relaxed">
                  {car.description}
                </p>
              </div>
            </motion.div>

            {/* ── PRICE SECTION (mobile-visible, hidden on desktop where sidebar shows it) ── */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={4}
              className="lg:hidden rounded-xl border border-dark-border bg-dark-card p-6"
            >
              <div className="flex flex-wrap gap-6">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                    Daily
                  </p>
                  <p className="text-2xl font-extrabold text-white mt-1">
                    {formatPrice(car.dailyPrice)}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                    Weekly
                  </p>
                  <p className="text-2xl font-extrabold text-white mt-1">
                    {formatPrice(car.weeklyPrice)}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                    Monthly
                  </p>
                  <p className="text-2xl font-extrabold text-white mt-1">
                    {formatPrice(car.monthlyPrice)}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* ── SPECIFICATIONS GRID ── */}
            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={5}>
              <h2 className="text-xl font-bold text-white mb-5 flex items-center gap-2">
                <Gauge className="h-5 w-5 text-lion" />
                Specifications
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { icon: Settings2, label: "Engine", value: car.specs.engine },
                  { icon: Gauge, label: "Horsepower", value: `${car.specs.horsepower} HP` },
                  { icon: Settings2, label: "Transmission", value: car.specs.transmission },
                  { icon: Fuel, label: "Fuel", value: car.specs.fuelType },
                  { icon: Users, label: "Seats", value: car.specs.seats },
                  { icon: Settings2, label: "Doors", value: car.specs.doors },
                  { icon: Gauge, label: "Drive Type", value: car.specs.driveType },
                  { icon: Gauge, label: "Mileage", value: car.specs.mileage },
                ].map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-lg bg-dark-surface border border-dark-border p-4 space-y-2"
                  >
                    <spec.icon className="h-4 w-4 text-lion" />
                    <p className="text-[11px] font-medium uppercase tracking-wider text-gray-500">
                      {spec.label}
                    </p>
                    <p className="text-sm font-semibold text-white">
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Extra performance stats */}
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="rounded-lg bg-lion/10 border border-lion/25 p-4">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-gray-500">
                    Top Speed
                  </p>
                  <p className="text-lg font-bold text-white mt-1">
                    {car.specs.topSpeed}
                  </p>
                </div>
                <div className="rounded-lg bg-lion/10 border border-lion/25 p-4">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-gray-500">
                    Acceleration
                  </p>
                  <p className="text-lg font-bold text-white mt-1">
                    {car.specs.acceleration}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* ── FEATURES LIST ── */}
            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={6}>
              <h2 className="text-xl font-bold text-white mb-5">
                Features &amp; Amenities
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {enabledFeatures.map((feature) => (
                  <div
                    key={feature.name}
                    className="flex items-center gap-3 rounded-lg bg-dark-surface border border-dark-border px-4 py-3"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lion/20">
                      <Check className="h-3.5 w-3.5 text-lion-light" />
                    </span>
                    <span className="text-sm text-gray-300">
                      {feature.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* ── RENTAL CONDITIONS ── */}
            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={7}>
              <h2 className="text-xl font-bold text-white mb-5">
                Rental Conditions
              </h2>
              <div className="space-y-3">
                {[
                  {
                    icon: Shield,
                    title: "Insurance",
                    text: car.rentalConditions.insurance,
                  },
                  {
                    icon: MapPin,
                    title: "Security Deposit",
                    text: car.rentalConditions.deposit,
                  },
                  {
                    icon: Gauge,
                    title: "Mileage Policy",
                    text: car.rentalConditions.mileage,
                  },
                  {
                    icon: Clock,
                    title: "Cancellation",
                    text: car.rentalConditions.cancellation,
                  },
                  {
                    icon: Users,
                    title: "Minimum Age",
                    text: car.rentalConditions.minimumAge,
                  },
                  {
                    icon: Calendar,
                    title: "Required Documents",
                    text: car.rentalConditions.documents,
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-lg bg-dark-surface border border-dark-border p-4"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-lion/15">
                      <item.icon className="h-4 w-4 text-lion-light" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {item.title}
                      </p>
                      <p className="text-sm text-gray-400 mt-0.5">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* ── LOCATION INFO ── */}
            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={8}>
              <h2 className="text-xl font-bold text-white mb-5 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-lion" />
                Pick-Up Locations
              </h2>
              <div className="rounded-xl bg-dark-surface border border-dark-border p-6">
                <p className="text-sm text-gray-400 mb-4">
                  This vehicle is available for pick-up at any of our Dubai
                  locations. Select your preferred location during booking.
                </p>
                <div className="flex flex-wrap gap-2">
                  {LOCATIONS.map((loc) => (
                    <span
                      key={loc}
                      className="rounded-full bg-dark border border-dark-border px-3.5 py-1.5 text-xs font-medium text-gray-400"
                    >
                      {loc}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-lion/15">
                    <MessageCircle className="h-5 w-5 text-lion-light" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Need a different location?
                    </p>
                    <a
                      href="https://wa.me/971501234567"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#25D366] hover:underline"
                    >
                      Contact us on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ======================== RIGHT SIDEBAR (BOOKING WIDGET) ======================== */}
          <div className="w-full lg:w-[380px] xl:w-[420px] shrink-0">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={3}
              className="lg:sticky lg:top-24"
            >
              <div
                className={cn(
                  "rounded-2xl border border-dark-border overflow-hidden",
                  "bg-gradient-to-b from-dark-card/80 to-dark-surface/60",
                  "backdrop-blur-xl shadow-2xl shadow-black/40"
                )}
              >
                {/* Price header */}
                <div className="border-b border-dark-border px-6 pt-6 pb-5">
                  <div className="flex flex-wrap gap-6">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-wider text-gray-500">
                        Daily
                      </p>
                      <p className="text-2xl font-extrabold text-white mt-1">
                        {formatPrice(car.dailyPrice)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-wider text-gray-500">
                        Weekly
                      </p>
                      <p className="text-2xl font-extrabold text-white mt-1">
                        {formatPrice(car.weeklyPrice)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-wider text-gray-500">
                        Monthly
                      </p>
                      <p className="text-2xl font-extrabold text-white mt-1">
                        {formatPrice(car.monthlyPrice)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Form */}
                <div className="px-6 py-5 space-y-4">
                  {/* Pickup Location */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium uppercase tracking-wider text-gray-500">
                      Pick-Up Location
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                      <select
                        value={pickupLocation}
                        onChange={(e) => setPickupLocation(e.target.value)}
                        className={cn(
                          "w-full appearance-none rounded-lg border border-dark-border bg-dark-surface",
                          "pl-10 pr-4 py-2.5 text-sm text-white",
                          "focus:outline-none focus:ring-1 focus:ring-lion focus:border-lion",
                          "transition-colors"
                        )}
                      >
                        {LOCATIONS.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Dropoff Location */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium uppercase tracking-wider text-gray-500">
                      Drop-Off Location
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                      <select
                        value={dropoffLocation}
                        onChange={(e) => setDropoffLocation(e.target.value)}
                        className={cn(
                          "w-full appearance-none rounded-lg border border-dark-border bg-dark-surface",
                          "pl-10 pr-4 py-2.5 text-sm text-white",
                          "focus:outline-none focus:ring-1 focus:ring-lion focus:border-lion",
                          "transition-colors"
                        )}
                      >
                        {LOCATIONS.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Pickup Date + Time */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium uppercase tracking-wider text-gray-500">
                        Pickup Date
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                        <input
                          type="date"
                          value={pickupDate}
                          onChange={(e) => setPickupDate(e.target.value)}
                          className={cn(
                            "w-full rounded-lg border border-dark-border bg-dark-surface",
                            "pl-10 pr-3 py-2.5 text-sm text-white",
                            "focus:outline-none focus:ring-1 focus:ring-lion focus:border-lion",
                            "transition-colors [color-scheme:dark]"
                          )}
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium uppercase tracking-wider text-gray-500">
                        Time
                      </label>
                      <div className="relative">
                        <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                        <input
                          type="time"
                          value={pickupTime}
                          onChange={(e) => setPickupTime(e.target.value)}
                          className={cn(
                            "w-full rounded-lg border border-dark-border bg-dark-surface",
                            "pl-10 pr-3 py-2.5 text-sm text-white",
                            "focus:outline-none focus:ring-1 focus:ring-lion focus:border-lion",
                            "transition-colors [color-scheme:dark]"
                          )}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Return Date + Time */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium uppercase tracking-wider text-gray-500">
                        Return Date
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                        <input
                          type="date"
                          value={returnDate}
                          onChange={(e) => setReturnDate(e.target.value)}
                          min={pickupDate || undefined}
                          className={cn(
                            "w-full rounded-lg border border-dark-border bg-dark-surface",
                            "pl-10 pr-3 py-2.5 text-sm text-white",
                            "focus:outline-none focus:ring-1 focus:ring-lion focus:border-lion",
                            "transition-colors [color-scheme:dark]"
                          )}
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium uppercase tracking-wider text-gray-500">
                        Time
                      </label>
                      <div className="relative">
                        <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                        <input
                          type="time"
                          value={returnTime}
                          onChange={(e) => setReturnTime(e.target.value)}
                          className={cn(
                            "w-full rounded-lg border border-dark-border bg-dark-surface",
                            "pl-10 pr-3 py-2.5 text-sm text-white",
                            "focus:outline-none focus:ring-1 focus:ring-lion focus:border-lion",
                            "transition-colors [color-scheme:dark]"
                          )}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Duration + Estimate */}
                  <div className="rounded-lg bg-dark/60 border border-dark-border px-4 py-3 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Duration</span>
                      <span className="font-medium text-white">
                        {rentalDays} {rentalDays === 1 ? "day" : "days"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between border-t border-dark-border pt-2">
                      <span className="text-sm text-gray-500">
                        Estimated Total
                      </span>
                      <span className="text-xl font-extrabold text-gold">
                        {formatPrice(estimatedTotal)}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-600">
                      Taxes &amp; fees calculated at checkout
                    </p>
                  </div>

                  {/* Book Now CTA */}
                  <Link
                    href={`/checkout?car=${car.slug}`}
                    className={cn(
                      "flex w-full items-center justify-center gap-2 rounded-xl",
                      "bg-gradient-to-r from-[#556B2F] to-[#6B8E23]",
                      "px-6 py-3.5 text-base font-bold text-white uppercase tracking-wider",
                      "hover:from-[#6B8E23] hover:to-[#556B2F]",
                      "active:from-[#3d4419] active:to-[#4B5320]",
                      "transition-all duration-300",
                      "shadow-lg shadow-lion/25",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lion focus-visible:ring-offset-2 focus-visible:ring-offset-dark"
                    )}
                  >
                    Book Now
                  </Link>

                  {/* WhatsApp */}
                  <a
                    href="https://wa.me/971501234567"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "flex w-full items-center justify-center gap-2 rounded-xl",
                      "border border-[#25D366]/30 bg-[#25D366]/10",
                      "px-6 py-3 text-sm font-semibold text-[#25D366]",
                      "hover:bg-[#25D366]/20 transition-colors duration-200"
                    )}
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chat on WhatsApp
                  </a>
                </div>

                {/* Footer note */}
                <div className="border-t border-dark-border px-6 py-4">
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Shield className="h-3.5 w-3.5 shrink-0" />
                    <span>Secure booking · Free cancellation up to 24h</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ────────────────────────────── RELATED VEHICLES ────────────────────────────── */}
      <section className="border-t border-dark-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            custom={0}
            className="mb-8"
          >
            <h2 className="text-2xl font-bold text-white">
              You Might Also Like
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Similar sports cars available for rent in Dubai
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_RELATED_CARS.map((related, i) => (
              <motion.div
                key={related.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUp}
                custom={i + 1}
              >
                <Link
                  href={`/cars/${related.slug}`}
                  className="group block overflow-hidden rounded-xl bg-dark-card border border-dark-border hover:border-dark-border/80 hover:shadow-2xl hover:shadow-black/40 transition-all duration-300"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-dark-surface">
                    <Image
                      src={
                        related.images[0] ||
                        imagePlaceholder(`${related.brand} ${related.model}`)
                      }
                      alt={`${related.brand} ${related.model}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 right-3">
                      <span className="rounded-md bg-lion/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white shadow-md backdrop-blur-sm">
                        {related.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 space-y-3">
                    <h3 className="text-lg font-bold text-white leading-tight">
                      {related.brand} {related.model}
                      <span className="ml-1.5 font-medium text-gray-500">
                        {related.year}
                      </span>
                    </h3>
                    <p className="text-2xl font-extrabold text-white">
                      <span className="text-sm font-medium text-gray-500">
                        AED{" "}
                      </span>
                      {related.dailyPrice}
                      <span className="text-sm font-normal text-gray-500">
                        /day
                      </span>
                    </p>
                    <div className="flex items-center gap-4 border-t border-dark-border pt-3">
                      <div className="flex items-center gap-1.5 text-gray-400">
                        <Settings2 className="h-4 w-4 text-lion" />
                        <span className="text-xs font-medium">
                          {related.transmission}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-gray-400">
                        <Fuel className="h-4 w-4 text-lion" />
                        <span className="text-xs font-medium">
                          {related.fuelType}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-gray-400">
                        <Users className="h-4 w-4 text-lion" />
                        <span className="text-xs font-medium">
                          {related.seats}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-gray-400">
                        <Gauge className="h-4 w-4 text-lion" />
                        <span className="text-xs font-medium">
                          {related.horsepower} HP
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
