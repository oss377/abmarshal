"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Car, Headphones, Star, CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

const statsT = (t: any) => t.statsPage || {};

function useCountUp(end: number, duration: number, inView: boolean, prefix = "", suffix = "") {
  const [value, setValue] = useState("0");

  useEffect(() => {
    if (!inView) return;
    let startTime: number;
    let animFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * end);
      setValue(`${prefix}${current.toLocaleString()}${suffix}`);
      if (progress < 1) {
        animFrame = requestAnimationFrame(animate);
      }
    };

    animFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animFrame);
  }, [inView, end, duration, prefix, suffix]);

  return value;
}

interface StatCardProps {
  icon: React.ElementType;
  rawValue: string;
  numericValue: number;
  prefix: string;
  suffix: string;
  label: string;
  isDark: boolean;
  delay: number;
  isInView: boolean;
}

function StatCard({ icon: Icon, numericValue, prefix, suffix, label, isDark, delay, isInView }: StatCardProps) {
  const countValue = useCountUp(numericValue, 2000, isInView, prefix, suffix);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={cn(
        "group relative p-8 rounded-2xl border text-center transition-all duration-300",
        "hover:-translate-y-1 hover:shadow-xl",
        isDark
          ? "border-white/[0.06] bg-white/[0.03] hover:bg-white/[0.06] hover:border-[#D4AF37]/20"
          : "border-black/[0.06] bg-white/50 hover:bg-white hover:border-[#4B5320]/20 hover:shadow-black/5"
      )}
    >
      <div
        className={cn(
          "w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 transition-colors duration-300",
          isDark
            ? "bg-[#D4AF37]/10 group-hover:bg-[#D4AF37]/20"
            : "bg-[#4B5320]/10 group-hover:bg-[#4B5320]/15"
        )}
      >
        <Icon
          className={cn(
            "w-7 h-7 transition-colors",
            isDark ? "text-[#D4AF37]" : "text-[#4B5320]"
          )}
        />
      </div>
      <div
        className="text-4xl sm:text-5xl font-black mb-2 bg-clip-text text-transparent"
        style={{
          backgroundImage: "linear-gradient(135deg, #4B5320 0%, #D4AF37 50%, #6B8E23 100%)",
        }}
      >
        {countValue}
      </div>
      <div
        className={cn(
          "text-sm font-medium uppercase tracking-widest",
          isDark ? "text-gray-400" : "text-gray-500"
        )}
      >
        {label}
      </div>
    </motion.div>
  );
}

const statConfigs = [
  { icon: Car, rawValue: "50+", numericValue: 50, prefix: "", suffix: "+", labelKey: "vehicles" },
  { icon: Headphones, rawValue: "24/7", numericValue: 24, prefix: "", suffix: "/7", labelKey: "support" },
  { icon: Star, rawValue: "5★", numericValue: 5, prefix: "", suffix: "★", labelKey: "rating" },
  { icon: CreditCard, rawValue: "100%", numericValue: 100, prefix: "", suffix: "%", labelKey: "pricing" },
];

const defaultLabels: Record<string, string> = {
  vehicles: "Premium Vehicles",
  support: "Customer Support",
  rating: "Premium Experience",
  pricing: "Transparent Pricing",
};

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

export default function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === "dark";
  const st = statsT(t);

  return (
    <section
      ref={ref}
      className={cn(
        "relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden",
        isDark ? "bg-[#111111]" : "bg-white"
      )}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background: isDark
              ? "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(212,175,55,0.04) 0%, transparent 60%)"
              : "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(75,83,32,0.03) 0%, transparent 60%)",
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span
            className={cn(
              "inline-block text-sm font-semibold tracking-[0.2em] uppercase mb-4",
              isDark ? "text-[#8BC34A]" : "text-[#4B5320]"
            )}
          >
            {st.label || "BY THE NUMBERS"}
          </span>
          <h2
            className={cn(
              "text-3xl sm:text-4xl lg:text-5xl font-bold",
              isDark ? "text-white" : "text-gray-900"
            )}
          >
            {st.title || "WHY LION"}
          </h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {statConfigs.map((stat, i) => {
            const label =
              (st as any)?.[stat.labelKey] || defaultLabels[stat.labelKey];
            return (
              <StatCard
                key={stat.labelKey}
                icon={stat.icon}
                rawValue={stat.rawValue}
                numericValue={stat.numericValue}
                prefix={stat.prefix}
                suffix={stat.suffix}
                label={label}
                isDark={isDark}
                delay={i * 0.1}
                isInView={isInView}
              />
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
