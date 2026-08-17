"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Car, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

const ctaT = (t: any) => t.finalCta || {};

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
} as const;

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
  },
} as const;

const buttonVariant = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
} as const;

export default function FinalCTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === "dark";
  const ct = ctaT(t);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const carScale = useTransform(scrollYProgress, [0.2, 0.6], [0.3, 1]);
  const carOpacity = useTransform(scrollYProgress, [0.15, 0.5], [0, 0.15]);
  const glowOpacity = useTransform(scrollYProgress, [0.3, 0.6], [0, 0.6]);

  return (
    <section
      ref={sectionRef}
      className={cn(
        "relative min-h-screen flex items-center justify-center overflow-hidden",
        isDark ? "bg-[#0a0a0a]" : "bg-[#0d0d0d]"
      )}
    >
      <div
        className="absolute inset-0"
        style={{
          background: isDark
            ? "radial-gradient(ellipse 100% 60% at 50% 100%, rgba(75,83,32,0.12) 0%, transparent 50%), radial-gradient(ellipse 60% 40% at 50% 40%, rgba(212,175,55,0.06) 0%, transparent 50%)"
            : "radial-gradient(ellipse 100% 60% at 50% 100%, rgba(75,83,32,0.08) 0%, transparent 50%), radial-gradient(ellipse 60% 40% at 50% 40%, rgba(212,175,55,0.04) 0%, transparent 50%)",
        }}
      />

      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: glowOpacity }}
      >
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[120px]"
          style={{
            background: isDark
              ? "radial-gradient(circle, rgba(212,175,55,0.08) 0%, transparent 70%)"
              : "radial-gradient(circle, rgba(75,83,32,0.06) 0%, transparent 70%)",
          }}
        />
      </motion.div>

      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          scale: carScale,
          opacity: carOpacity,
        }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <Car
            className={cn(
              "w-64 h-64 sm:w-96 sm:h-96",
              isDark ? "text-white" : "text-white"
            )}
            strokeWidth={0.5}
          />
        </div>
      </motion.div>

      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={`beam-${i}`}
            className="absolute bottom-0"
            style={{
              left: `${35 + i * 15}%`,
              width: "4px",
              height: "40%",
              background: isDark
                ? `linear-gradient(0deg, rgba(212,175,55,${0.15 - i * 0.03}) 0%, transparent 100%)`
                : `linear-gradient(0deg, rgba(212,175,55,${0.1 - i * 0.02}) 0%, transparent 100%)`,
              filter: "blur(8px)",
              transformOrigin: "bottom center",
              transform: `rotate(${-10 + i * 10}deg)`,
            }}
            animate={{
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 2 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div
        className={cn(
          "absolute inset-0 pointer-events-none",
          isDark ? "opacity-[0.015]" : "opacity-[0.02]"
        )}
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div variants={fadeUp} className="mb-8">
            <span
              className={cn(
                "inline-flex items-center gap-2 px-5 py-2.5 rounded-full border backdrop-blur-sm text-sm font-medium tracking-wider uppercase",
                isDark
                  ? "border-[#D4AF37]/20 text-[#D4AF37] bg-[#D4AF37]/5"
                  : "border-[#4B5320]/20 text-[#4B5320] bg-[#4B5320]/5"
              )}
            >
              <Car className="w-4 h-4" />
              {ct.badge || "LION CAR RENTAL"}
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] mb-8"
          >
            <span
              className={cn(
                "block",
                isDark ? "text-white" : "text-white"
              )}
            >
              {ct.headlineLine1 || "YOUR NEXT DRIVE"}
            </span>
            <span
              className="block bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #4B5320 0%, #D4AF37 40%, #6B8E23 70%, #D4AF37 100%)",
                backgroundSize: "200% 200%",
              }}
            >
              {ct.headlineLine2 || "STARTS HERE"}
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className={cn(
              "text-lg sm:text-xl max-w-2xl mx-auto mb-12",
              isDark ? "text-gray-400" : "text-gray-300"
            )}
          >
            {ct.subtitle || "Experience Dubai behind the wheel of something extraordinary. Premium cars, transparent pricing, unforgettable journeys."}
          </motion.p>

          <motion.div
            variants={buttonVariant}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/cars"
              className={cn(
                "group inline-flex items-center gap-3 px-10 py-5 rounded-2xl font-bold text-base transition-all duration-300",
                "bg-gradient-to-r from-[#4B5320] to-[#6B8E23] text-white",
                "hover:from-[#6B8E23] hover:to-[#4B5320] hover:shadow-xl hover:shadow-[#4B5320]/30",
                "active:scale-[0.97]"
              )}
            >
              {ct.bookYourCar || "BOOK YOUR CAR"}
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/cars"
              className={cn(
                "inline-flex items-center gap-2 px-10 py-5 rounded-2xl border-2 font-bold text-base backdrop-blur-sm transition-all duration-300",
                isDark
                  ? "border-white/20 text-white hover:border-[#D4AF37]/50 hover:bg-white/5 hover:text-[#D4AF37]"
                  : "border-white/30 text-white hover:border-white/50 hover:bg-white/10"
              )}
            >
              {ct.exploreFleet || "EXPLORE THE FLEET"}
            </Link>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
    </section>
  );
}
