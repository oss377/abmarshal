"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Search, CalendarCheck, CarFront } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

const steps = [
  {
    num: "01",
    titleKey: "choose",
    titleFallback: "CHOOSE",
    descKey: "chooseDesc",
    descFallback: "Find your perfect car",
    Icon: Search,
  },
  {
    num: "02",
    titleKey: "book",
    titleFallback: "BOOK",
    descKey: "bookDesc",
    descFallback: "Select your dates and location",
    Icon: CalendarCheck,
  },
  {
    num: "03",
    titleKey: "drive",
    titleFallback: "DRIVE",
    descKey: "driveDesc",
    descFallback: "Pick up your car and enjoy Dubai",
    Icon: CarFront,
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.15 },
  },
} as const;

const stepVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
} as const;

export default function HowItWorksCinematic() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === "dark";
  const hw = (t as any).howItWorksCinematic || {};

  return (
    <section
      ref={ref}
      className={cn(
        "relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden",
        isDark ? "bg-[#0a0a0a]" : "bg-[#f8f9fa]"
      )}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background: isDark
              ? "radial-gradient(ellipse 80% 40% at 50% 50%, rgba(75,83,32,0.06) 0%, transparent 60%)"
              : "radial-gradient(ellipse 80% 40% at 50% 50%, rgba(75,83,32,0.03) 0%, transparent 60%)",
          }}
        />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span
            className={cn(
              "inline-block text-sm font-semibold tracking-[0.2em] uppercase mb-4",
              isDark ? "text-[#8BC34A]" : "text-[#4B5320]"
            )}
          >
            {hw.sectionLabel || "SIMPLE PROCESS"}
          </span>
          <h2
            className={cn(
              "text-3xl sm:text-4xl lg:text-5xl font-bold",
              isDark ? "text-white" : "text-gray-900"
            )}
          >
            {hw.title || "HOW IT WORKS"}
          </h2>
        </motion.div>

        <div className="relative">
          <div
            className={cn(
              "hidden lg:block absolute top-[60px] left-[16.66%] right-[16.66%] h-[2px]",
              isDark
                ? "bg-gradient-to-r from-[#4B5320]/20 via-[#D4AF37]/40 to-[#4B5320]/20"
                : "bg-gradient-to-r from-[#4B5320]/15 via-[#4B5320]/30 to-[#4B5320]/15"
            )}
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
              className="h-full origin-left"
              style={{
                background: isDark
                  ? "linear-gradient(90deg, transparent, #D4AF37, transparent)"
                  : "linear-gradient(90deg, transparent, #4B5320, transparent)",
              }}
            />
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8"
          >
            {steps.map((step, i) => {
              const title = hw[step.titleKey] || step.titleFallback;
              const desc = hw[step.descKey] || step.descFallback;
              return (
                <motion.div
                  key={step.num}
                  variants={stepVariant}
                  className="flex flex-col items-center text-center group"
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={cn(
                      "relative w-[120px] h-[120px] rounded-full flex items-center justify-center mb-8",
                      "transition-shadow duration-300",
                      isDark
                        ? "bg-gradient-to-br from-[#1a1a1a] to-[#111111] border border-white/[0.08] shadow-lg shadow-black/20 group-hover:shadow-[#D4AF37]/10"
                        : "bg-gradient-to-br from-white to-[#f8f9fa] border border-black/[0.06] shadow-lg shadow-black/5 group-hover:shadow-[#4B5320]/10"
                    )}
                  >
                    <span
                      className="absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center text-xs font-black bg-clip-text text-transparent"
                      style={{
                        backgroundImage: "linear-gradient(135deg, #4B5320, #D4AF37)",
                      }}
                    >
                      {step.num}
                    </span>
                    <step.Icon
                      className={cn(
                        "w-10 h-10 transition-colors duration-300",
                        isDark
                          ? "text-[#D4AF37] group-hover:text-[#F5E6A3]"
                          : "text-[#4B5320] group-hover:text-[#6B8E23]"
                      )}
                    />
                  </motion.div>

                  <h3
                    className={cn(
                      "text-2xl font-black tracking-wider mb-3",
                      isDark ? "text-white" : "text-gray-900"
                    )}
                  >
                    {step.num} — {title}
                  </h3>
                  <p
                    className={cn(
                      "text-base max-w-[240px]",
                      isDark ? "text-gray-400" : "text-gray-500"
                    )}
                  >
                    {desc}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
