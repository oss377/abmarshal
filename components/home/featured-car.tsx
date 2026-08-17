"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Zap, Settings, Users, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

const featuredT = (t: any) => t.featured || {};

const specs = [
  { icon: Zap, value: "620", label: "HP" },
  { icon: "V10", value: "V10", label: "Engine" },
  { icon: Settings, value: "Auto", label: "Transmission" },
  { icon: Users, value: "2", label: "Seats" },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
} as const;

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
} as const;

export default function FeaturedCar() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === "dark";
  const ft = featuredT(t);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const carY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.3, 1, 1, 0.3]);

  return (
    <section
      ref={sectionRef}
      className={cn(
        "relative w-full min-h-[80vh] flex items-center overflow-hidden",
        isDark ? "bg-[#0a0a0a]" : "bg-[#f0f2f5]"
      )}
    >
      <div
        className="absolute inset-0"
        style={{
          background: isDark
            ? "radial-gradient(ellipse 70% 60% at 70% 50%, rgba(212,175,55,0.06) 0%, transparent 70%), radial-gradient(ellipse 50% 40% at 20% 60%, rgba(75,83,32,0.08) 0%, transparent 60%)"
            : "radial-gradient(ellipse 70% 60% at 70% 50%, rgba(212,175,55,0.04) 0%, transparent 70%), radial-gradient(ellipse 50% 40% at 20% 60%, rgba(75,83,32,0.05) 0%, transparent 60%)",
        }}
      />

      <div
        className={cn(
          "absolute inset-0 pointer-events-none",
          isDark ? "opacity-[0.02]" : "opacity-[0.025]"
        )}
        style={{
          backgroundImage: isDark
            ? "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)"
            : "linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center">
          <motion.div
            variants={container}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="lg:col-span-2 order-2 lg:order-1"
          >
            <motion.span
              variants={fadeUp}
              className={cn(
                "inline-block text-sm font-semibold tracking-[0.2em] uppercase mb-4",
                isDark ? "text-[#D4AF37]" : "text-[#4B5320]"
              )}
            >
              {ft.featuredLabel || "FEATURED"}
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className={cn(
                "text-5xl sm:text-6xl lg:text-7xl font-black mb-4 leading-none tracking-tight",
                isDark ? "text-white" : "text-gray-900"
              )}
            >
              {ft.theBeast || "THE BEAST"}
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className={cn(
                "text-xl sm:text-2xl font-light mb-8",
                isDark ? "text-gray-400" : "text-gray-500"
              )}
            >
              {ft.modelName || "Lamborghini Huracán EVO"}
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="grid grid-cols-2 gap-4 mb-10"
            >
              {specs.map((spec) => {
                const Icon = typeof spec.icon === "string" ? null : spec.icon;
                return (
                  <div
                    key={spec.label}
                    className={cn(
                      "flex items-center gap-3 p-3 rounded-xl transition-colors",
                      isDark
                        ? "bg-white/[0.04] border border-white/[0.06]"
                        : "bg-white/60 border border-black/[0.04]"
                    )}
                  >
                    {Icon ? (
                      <Icon
                        className={cn(
                          "w-5 h-5 shrink-0",
                          isDark ? "text-[#D4AF37]" : "text-[#4B5320]"
                        )}
                      />
                    ) : (
                      <span
                        className={cn(
                          "text-sm font-bold shrink-0",
                          isDark ? "text-[#D4AF37]" : "text-[#4B5320]"
                        )}
                      >
                        {String(spec.icon)}
                      </span>
                    )}
                    <div>
                      <div
                        className={cn(
                          "font-bold text-lg leading-tight",
                          isDark ? "text-white" : "text-gray-900"
                        )}
                      >
                        {spec.value === "620"
                          ? `620 ${spec.label}`
                          : spec.value}
                      </div>
                      <div
                        className={cn(
                          "text-xs uppercase tracking-wider",
                          isDark ? "text-gray-500" : "text-gray-400"
                        )}
                      >
                        {spec.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>

            <motion.div variants={fadeUp} className="mb-6">
              <span
                className="text-3xl sm:text-4xl font-black bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, #D4AF37 0%, #F5E6A3 50%, #D4AF37 100%)",
                }}
              >
                {ft.price || "AED 1,499"}
              </span>
              <span
                className={cn(
                  "text-lg ml-2",
                  isDark ? "text-gray-500" : "text-gray-400"
                )}
              >
                {ft.perDay || "/ DAY"}
              </span>
            </motion.div>

            <motion.div variants={fadeUp}>
              <Link
                href="/cars?category=supercar"
                className={cn(
                  "group inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-base transition-all duration-300",
                  "bg-gradient-to-r from-[#4B5320] to-[#6B8E23] text-white",
                  "hover:from-[#6B8E23] hover:to-[#4B5320] hover:shadow-xl hover:shadow-[#4B5320]/25",
                  "active:scale-[0.97]"
                )}
              >
                {ft.rentThisCar || "RENT THIS CAR"}
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            className="lg:col-span-3 order-1 lg:order-2 relative"
            initial={{ opacity: 0, x: 60, scale: 0.95 }}
            animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.15 }}
          >
            <div className="relative aspect-[4/3] lg:aspect-[16/11] rounded-3xl overflow-hidden">
              <motion.div style={{ y: carY }} className="absolute inset-0">
                <Image
                  src="https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&q=80"
                  alt="Lamborghini Huracán EVO"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  priority
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/10" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>

            <div
              className={cn(
                "absolute -bottom-6 -left-6 sm:left-8 px-5 py-3 rounded-2xl backdrop-blur-xl border",
                isDark
                  ? "bg-white/10 border-white/10"
                  : "bg-white/60 border-black/[0.06]"
              )}
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span
                  className={cn(
                    "text-sm font-medium",
                    isDark ? "text-white" : "text-gray-800"
                  )}
                >
                  {ft.available || "Available Now"}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
