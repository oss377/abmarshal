"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Search, Calendar, MapPin, ChevronRight, Car, Sparkles, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { LOCATIONS } from "@/lib/constants";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 49297;
  return x - Math.floor(x);
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
} as const;

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
} as const;

const carSilhouettes = [
  { emoji: "🏎️", delay: 0, x: "75%", y: "20%", size: "text-7xl", opacity: 0.06 },
  { emoji: "🚗", delay: 2, x: "85%", y: "60%", size: "text-5xl", opacity: 0.04 },
  { emoji: "🚙", delay: 4, x: "15%", y: "75%", size: "text-6xl", opacity: 0.05 },
  { emoji: "🚕", delay: 1, x: "90%", y: "40%", size: "text-4xl", opacity: 0.03 },
];

export default function HeroSection() {
  const router = useRouter();
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === "dark";

  const [pickupLocation, setPickupLocation] = useState("");
  const [dropoffLocation, setDropoffLocation] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");

  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 600], [0, 150]);
  const contentY = useTransform(scrollY, [0, 600], [0, -50]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (pickupLocation) params.set("pickup", pickupLocation);
    if (dropoffLocation) params.set("dropoff", dropoffLocation);
    if (pickupDate) params.set("pickupDate", pickupDate);
    if (returnDate) params.set("returnDate", returnDate);
    router.push(`/cars?${params.toString()}`);
  };

  return (
    <section className={cn("relative min-h-[100vh] flex items-center justify-center overflow-hidden", isDark ? "bg-[#0a0a0a]" : "bg-[#f0f2f5]")}>
      {/* Animated Background Layers */}
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        {/* Gradient orbs */}
        <div className="absolute inset-0 animate-ken-burns">
          <div
            className="absolute inset-0"
            style={{
              background: isDark
                ? "radial-gradient(ellipse 90% 60% at 30% 40%, rgba(75,83,32,0.18) 0%, transparent 70%)"
                : "radial-gradient(ellipse 90% 60% at 30% 40%, rgba(75,83,32,0.1) 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: isDark
                ? "radial-gradient(ellipse 70% 50% at 75% 55%, rgba(212,168,67,0.1) 0%, transparent 60%)"
                : "radial-gradient(ellipse 70% 50% at 75% 55%, rgba(212,168,67,0.07) 0%, transparent 60%)",
            }}
          />
        </div>

        {/* Speed Lines */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <div
              key={`speed-${i}`}
              className={cn("absolute h-[1px] animate-speed-line", isDark ? "bg-gradient-to-r from-transparent via-white/10 to-transparent" : "bg-gradient-to-r from-transparent via-black/5 to-transparent")}
              style={{
                top: `${20 + i * 15}%`,
                width: `${200 + i * 80}px`,
                animationDelay: `${i * 0.7}s`,
                animationDuration: `${2.5 + i * 0.3}s`,
              }}
            />
          ))}
        </div>

        {/* Floating Car Silhouettes */}
        <div className="absolute inset-0 pointer-events-none">
          {carSilhouettes.map((car, i) => (
            <motion.div
              key={i}
              className={cn("absolute", car.size)}
              style={{ left: car.x, top: car.y, opacity: car.opacity }}
              animate={{
                y: [0, -15, 0],
                rotate: [0, 2, 0, -1, 0],
              }}
              transition={{
                duration: 6 + i,
                repeat: Infinity,
                ease: "easeInOut",
                delay: car.delay,
              }}
            >
              {car.emoji}
            </motion.div>
          ))}
        </div>

        {/* Grid Pattern */}
        <div
          className={cn("absolute inset-0 pointer-events-none", isDark ? "opacity-[0.025]" : "opacity-[0.03]")}
          style={{
            backgroundImage: isDark
              ? "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)"
              : "linear-gradient(rgba(0,0,0,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.06) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />

        {/* Particle Dots */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 30 }).map((_, i) => {
            const r1 = seededRandom(i * 7 + 100);
            const r2 = seededRandom(i * 13 + 200);
            const r3 = seededRandom(i * 19 + 300);
            const r4 = seededRandom(i * 23 + 400);
            const r5 = seededRandom(i * 31 + 500);
            const r6 = seededRandom(i * 37 + 600);
            return (
              <motion.div
                key={`p-${i}`}
                className={cn("absolute rounded-full", isDark ? "bg-white/[0.06]" : "bg-black/[0.06]")}
                style={{
                  width: `${r1 * 4 + 1}px`,
                  height: `${r2 * 4 + 1}px`,
                  left: `${r3 * 100}%`,
                  top: `${r4 * 100}%`,
                }}
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.3, 0.8, 0.3],
                  scale: [1, 1.5, 1],
                }}
                transition={{
                  duration: r5 * 4 + 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: r6 * 5,
                }}
              />
            );
          })}
        </div>

        {/* Gradient fade edges */}
        <div className={cn("absolute inset-0", isDark ? "bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a]" : "bg-gradient-to-b from-[#f0f2f5] via-transparent to-[#f0f2f5]")} />
      </motion.div>

      {/* Main Content */}
      <motion.div style={{ y: contentY, opacity }} className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-44">
        <motion.div variants={container} initial="hidden" animate="show" className="text-center">
          {/* Animated Badge */}
          <motion.div variants={item} className="flex justify-center mb-8">
            <div className={cn(
              "inline-flex items-center gap-2 px-5 py-2.5 rounded-full border backdrop-blur-sm transition-colors",
              isDark
                ? "border-[#4B5320]/30 bg-[#4B5320]/10"
                : "border-[#4B5320]/20 bg-[#4B5320]/5"
            )}>
              <Sparkles className="w-4 h-4 text-gold animate-scale-bounce" />
              <span className={cn("text-sm font-medium tracking-wide uppercase", isDark ? "text-[#8BC34A]" : "text-[#4B5320]")}>
                {t.hero.badge}
              </span>
              <Sparkles className="w-4 h-4 text-gold animate-scale-bounce" style={{ animationDelay: "0.5s" }} />
            </div>
          </motion.div>

          {/* Animated Title */}
          <motion.h1 variants={item} className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight mb-6 leading-[1.05]">
            <span className={cn("block", isDark ? "text-white" : "text-gray-900")}>
              {t.hero.titleLine1}
            </span>
            <span className="relative block">
              <span
                className="bg-clip-text text-transparent animate-gradient"
                style={{
                  backgroundImage: "linear-gradient(135deg, #22573c 0%, #4B5320 25%, #D4A843 50%, #6B8E23 75%, #22573c 100%)",
                  backgroundSize: "200% 200%",
                }}
              >
                {t.hero.titleLine2}
              </span>
              {/* Light sweep effect */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-light-sweep" style={{ animationDelay: "2s", animationDuration: "4s" }} />
              </div>
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={item}
            className={cn("max-w-2xl mx-auto text-lg sm:text-xl mb-10 leading-relaxed", isDark ? "text-gray-400" : "text-gray-600")}
          >
            {t.hero.subtitle}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={item} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/cars"
              className={cn(
                "group inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl font-semibold text-base transition-all duration-300",
                "bg-gradient-to-r from-[#4B5320] to-[#6B8E23] text-white",
                "hover:from-[#6B8E23] hover:to-[#4B5320] hover:shadow-xl hover:shadow-[#4B5320]/25",
                "active:scale-[0.97]"
              )}
            >
              <Car className="w-5 h-5" />
              {t.hero.exploreFleet}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/cars"
              className={cn(
                "inline-flex items-center gap-2 px-8 py-4 rounded-2xl border-2 font-semibold text-base backdrop-blur-sm transition-all duration-300",
                isDark
                  ? "border-white/20 text-white hover:border-gold/50 hover:bg-white/5 hover:text-gold"
                  : "border-black/15 text-gray-800 hover:border-[#4B5320]/40 hover:bg-[#4B5320]/5 hover:text-[#4B5320]"
              )}
            >
              {t.hero.bookNow}
              <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Booking Widget */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mt-16"
        >
          <form
            onSubmit={handleSearch}
            className={cn(
              "rounded-3xl p-6 sm:p-8 backdrop-blur-2xl transition-all duration-300",
              isDark
                ? "border border-white/[0.08] shadow-2xl shadow-black/30"
                : "border border-black/[0.06] shadow-2xl shadow-black/5",
            )}
            style={{
              background: isDark
                ? "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)"
                : "linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.5) 100%)",
            }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* Pickup Location */}
              <div className="lg:col-span-1">
                <label className={cn("block text-xs font-medium mb-2 uppercase tracking-wider", isDark ? "text-gray-400" : "text-gray-500")}>
                  {t.hero.pickupLocation}
                </label>
                <div className="relative">
                  <MapPin className={cn("absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4", isDark ? "text-[#8BC34A]" : "text-[#4B5320]")} />
                  <select
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    className={cn(
                      "w-full pl-10 pr-4 py-3 rounded-xl text-sm appearance-none cursor-pointer transition-colors focus:outline-none",
                      isDark
                        ? "bg-white/5 border border-white/10 text-white focus:border-[#4B5320]/50 focus:bg-white/[0.07]"
                        : "bg-white/60 border border-black/10 text-gray-800 focus:border-[#4B5320]/40 focus:bg-white/80"
                    )}
                  >
                    <option value="" className={isDark ? "bg-[#1a1a1a]" : "bg-white"}>{t.hero.selectLocation}</option>
                    {LOCATIONS.map((loc) => (
                      <option key={loc} value={loc} className={isDark ? "bg-[#1a1a1a]" : "bg-white"}>{loc}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Drop-off */}
              <div className="lg:col-span-1">
                <label className={cn("block text-xs font-medium mb-2 uppercase tracking-wider", isDark ? "text-gray-400" : "text-gray-500")}>
                  {t.hero.dropoffLocation}
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/70" />
                  <select
                    value={dropoffLocation}
                    onChange={(e) => setDropoffLocation(e.target.value)}
                    className={cn(
                      "w-full pl-10 pr-4 py-3 rounded-xl text-sm appearance-none cursor-pointer transition-colors focus:outline-none",
                      isDark
                        ? "bg-white/5 border border-white/10 text-white focus:border-[#4B5320]/50 focus:bg-white/[0.07]"
                        : "bg-white/60 border border-black/10 text-gray-800 focus:border-[#4B5320]/40 focus:bg-white/80"
                    )}
                  >
                    <option value="" className={isDark ? "bg-[#1a1a1a]" : "bg-white"}>{t.hero.selectLocation}</option>
                    {LOCATIONS.map((loc) => (
                      <option key={loc} value={loc} className={isDark ? "bg-[#1a1a1a]" : "bg-white"}>{loc}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Pickup Date */}
              <div className="lg:col-span-1">
                <label className={cn("block text-xs font-medium mb-2 uppercase tracking-wider", isDark ? "text-gray-400" : "text-gray-500")}>
                  {t.hero.pickupDate}
                </label>
                <div className="relative">
                  <Calendar className={cn("absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4", isDark ? "text-[#8BC34A]" : "text-[#4B5320]")} />
                  <input
                    type="date"
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    className={cn(
                      "w-full pl-10 pr-4 py-3 rounded-xl text-sm transition-colors focus:outline-none",
                      isDark
                        ? "bg-white/5 border border-white/10 text-white focus:border-[#4B5320]/50 focus:bg-white/[0.07] [color-scheme:dark]"
                        : "bg-white/60 border border-black/10 text-gray-800 focus:border-[#4B5320]/40 focus:bg-white/80 [color-scheme:light]"
                    )}
                  />
                </div>
              </div>

              {/* Return Date */}
              <div className="lg:col-span-1">
                <label className={cn("block text-xs font-medium mb-2 uppercase tracking-wider", isDark ? "text-gray-400" : "text-gray-500")}>
                  {t.hero.returnDate}
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/70" />
                  <input
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    min={pickupDate || new Date().toISOString().split("T")[0]}
                    className={cn(
                      "w-full pl-10 pr-4 py-3 rounded-xl text-sm transition-colors focus:outline-none",
                      isDark
                        ? "bg-white/5 border border-white/10 text-white focus:border-[#4B5320]/50 focus:bg-white/[0.07] [color-scheme:dark]"
                        : "bg-white/60 border border-black/10 text-gray-800 focus:border-[#4B5320]/40 focus:bg-white/80 [color-scheme:light]"
                    )}
                  />
                </div>
              </div>

              {/* Search Button */}
              <div className="lg:col-span-1 flex items-end">
                <button
                  type="submit"
                  className={cn(
                    "w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 active:scale-[0.97]",
                    "bg-gradient-to-r from-[#4B5320] to-[#6B8E23] text-white",
                    "hover:from-[#6B8E23] hover:to-[#4B5320] hover:shadow-lg hover:shadow-[#4B5320]/25",
                    "animate-glow-pulse"
                  )}
                >
                  <Search className="w-4 h-4" />
                  {t.hero.searchCars}
                </button>
              </div>
            </div>
          </form>
        </motion.div>

        {/* Animated Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-10"
        >
          <div className={cn(
            "grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 rounded-2xl p-6 backdrop-blur-xl",
            isDark
              ? "bg-white/[0.03] border border-white/[0.06]"
              : "bg-white/40 border border-black/[0.04]"
          )}>
            {[t.stats.vehicles, t.stats.customers, t.stats.support, t.stats.locations].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + i * 0.1 }}
                className="text-center"
              >
                <div className="text-2xl sm:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#6B8E23] to-[#D4A843]">
                  {stat.value}
                </div>
                <div className={cn("text-xs sm:text-sm mt-1 uppercase tracking-wider", isDark ? "text-gray-500" : "text-gray-500")}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className={cn("flex flex-col items-center gap-2", isDark ? "text-white/20" : "text-black/20")}
        >
          <div className="w-5 h-8 rounded-full border-2 border-current flex items-start justify-center p-1">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 rounded-full bg-current"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* WhatsApp floating */}
      <a
        href={`https://wa.me/${encodeURIComponent("+971501234567")}?text=${encodeURIComponent("Hello! I'm interested in renting a car.")}`}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-full",
          "bg-[#25D366] text-white font-medium text-sm",
          "shadow-lg shadow-[#25D366]/25 transition-all duration-300",
          "hover:scale-105 hover:shadow-xl hover:shadow-[#25D366]/30",
          "animate-float"
        )}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
        <span className="hidden sm:inline">Chat with us</span>
      </a>
    </section>
  );
}
