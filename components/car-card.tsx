"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Fuel, Users, Gauge, Settings2, Star } from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

interface CarCardProps {
  car: any;
}

export default function CarCard({ car }: CarCardProps) {
  const isFeatured = car.featured || car.isFeatured;
  const isLuxury = car.luxury || car.isLuxury;
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { t } = useI18n();

  const categoryBadge =
    car.category?.name || car.categoryName || null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      whileHover={{ y: -6 }}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-xl",
        isDark ? "bg-[#111111]" : "bg-white",
        isDark ? "border border-[#2a2a2a]" : "border border-gray-200",
        "shadow-lg shadow-black/20",
        isDark ? "hover:shadow-2xl hover:shadow-black/40 hover:border-[#3a3a3a]" : "hover:shadow-xl hover:shadow-gray-300/40 hover:border-gray-300",
        "transition-shadow duration-300"
      )}
    >
      {/* ── Image ── */}
      <div className={cn("relative aspect-video w-full overflow-hidden", isDark ? "bg-[#1a1a1a]" : "bg-gray-100")}>
        <Link href={`/cars/${car.slug}`} className="block h-full w-full">
          <motion.div
            className="h-full w-full"
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <Image
              src={car.mainImage || car.images?.[0]?.url || "/placeholder-car.jpg"}
              alt={`${car.brand?.name || car.brandName || ""} ${car.model || ""}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover"
              priority={isFeatured}
            />
          </motion.div>
        </Link>

        {/* ── Badges (top-left) ── */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
          {isFeatured && (
            <span className="inline-flex items-center gap-1 rounded-md bg-[#D4A843] px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-black shadow-md">
              <Star className="h-3 w-3 fill-current" />
              {t.carCard.featured}
            </span>
          )}
          {isLuxury && (
            <span className="inline-flex items-center gap-1 rounded-md bg-[#D4A843]/90 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-black shadow-md backdrop-blur-sm">
              {t.carCard.luxury}
            </span>
          )}
        </div>

        {/* ── Category badge (top-right) ── */}
        {categoryBadge && (
          <span className="absolute top-3 right-3 z-10 rounded-md bg-[#4B5320] px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-white shadow-md">
            {categoryBadge}
          </span>
        )}
      </div>

      {/* ── Content ── */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        {/* Title & subtitle */}
        <div>
          <h3 className={cn("text-lg font-bold leading-tight", isDark ? "text-white" : "text-gray-900")}>
            {car.brand?.name || car.brandName || ""}{" "}
            {car.model || ""}
            <span className={cn("ml-1.5 font-medium", isDark ? "text-gray-400" : "text-gray-500")}>
              {car.year || ""}
            </span>
          </h3>
          {categoryBadge && (
            <p className={cn("mt-0.5 text-sm", isDark ? "text-gray-500" : "text-gray-400")}>{categoryBadge}</p>
          )}
        </div>

        {/* Price */}
        <p className={cn("text-2xl font-extrabold", isDark ? "text-white" : "text-gray-900")}>
          <span className={cn("text-sm font-medium", isDark ? "text-gray-400" : "text-gray-500")}>AED </span>
          {car.dailyPrice || car.pricePerDay || 0}
          <span className={cn("text-sm font-normal", isDark ? "text-gray-500" : "text-gray-400")}>{t.carCard.perDay}</span>
        </p>

        {/* Specs row */}
        <div className={cn("mt-auto flex items-center gap-4 pt-3", isDark ? "border-t border-[#2a2a2a]" : "border-t border-gray-200")}>
          {/* Transmission */}
          <div className={cn("flex items-center gap-1.5", isDark ? "text-gray-400" : "text-gray-500")} title={t.carCard.transmission}>
            <Settings2 className="h-4 w-4 text-[#4B5320]" />
            <span className="text-xs font-medium capitalize">
              {car.transmission || "Automatic"}
            </span>
          </div>

          {/* Fuel */}
          <div className={cn("flex items-center gap-1.5", isDark ? "text-gray-400" : "text-gray-500")} title={t.carCard.fuelType}>
            <Fuel className="h-4 w-4 text-[#4B5320]" />
            <span className="text-xs font-medium capitalize">
              {car.fuelType || "Petrol"}
            </span>
          </div>

          {/* Seats */}
          <div className={cn("flex items-center gap-1.5", isDark ? "text-gray-400" : "text-gray-500")} title={t.carCard.seats}>
            <Users className="h-4 w-4 text-[#4B5320]" />
            <span className="text-xs font-medium">{car.seats || 5}</span>
          </div>

          {/* Horsepower (optional, only if available) */}
          {car.horsepower && (
            <div className={cn("flex items-center gap-1.5", isDark ? "text-gray-400" : "text-gray-500")} title={t.carCard.horsepower}>
              <Gauge className="h-4 w-4 text-[#4B5320]" />
              <span className="text-xs font-medium">{car.horsepower} HP</span>
            </div>
          )}
        </div>

        {/* ── Buttons ── */}
        <div className="flex gap-3 mt-2">
          <Link
            href={`/cars/${car.slug}`}
            className={cn(
              "flex-1 rounded-lg px-4 py-2.5 text-center text-sm font-semibold",
              "bg-[#4B5320] text-white",
              "hover:bg-[#5a6330] active:bg-[#3d4419]",
              "transition-colors duration-200"
            )}
          >
            {t.carCard.viewDetails}
          </Link>
          <Link
            href={`/checkout?car=${car.slug}`}
            className={cn(
              "flex-1 rounded-lg px-4 py-2.5 text-center text-sm font-semibold",
              "border border-[#4B5320] text-[#4B5320]",
              "hover:bg-[#4B5320] hover:text-white active:bg-[#3d4419]",
              "transition-colors duration-200"
            )}
          >
            {t.carCard.bookNow}
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
