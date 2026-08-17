"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

const dubaiT = (t: any) => t.dubai || {};

const locations = [
  { name: "DOWNTOWN", x: "15%", y: "35%", delay: 0 },
  { name: "MARINA", x: "35%", y: "60%", delay: 0.15 },
  { name: "PALM JUMEIRAH", x: "55%", y: "45%", delay: 0.3 },
  { name: "JUMEIRAH", x: "72%", y: "55%", delay: 0.45 },
  { name: "DUBAI AIRPORT", x: "88%", y: "30%", delay: 0.6 },
];

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 49297;
  return x - Math.floor(x);
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.3 },
  },
} as const;

const labelVariant = {
  hidden: { opacity: 0, y: 20, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
} as const;

export default function DubaiSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === "dark";
  const dt = dubaiT(t);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const carX = useTransform(scrollYProgress, [0.1, 0.9], ["-5%", "105%"]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section
      ref={sectionRef}
      className={cn(
        "relative w-full min-h-[70vh] flex flex-col items-center justify-center overflow-hidden py-20",
        isDark ? "bg-[#0a0a0a]" : "bg-[#0d0d0d]"
      )}
    >
      <div
        className="absolute inset-0"
        style={{
          background: isDark
            ? "radial-gradient(ellipse 100% 80% at 50% 100%, rgba(212,175,55,0.08) 0%, transparent 50%), radial-gradient(ellipse 80% 60% at 50% 0%, rgba(75,83,32,0.1) 0%, transparent 50%), linear-gradient(180deg, #0a0a0a 0%, #111111 50%, #0a0a0a 100%)"
            : "radial-gradient(ellipse 100% 80% at 50% 100%, rgba(212,175,55,0.05) 0%, transparent 50%), radial-gradient(ellipse 80% 60% at 50% 0%, rgba(75,83,32,0.06) 0%, transparent 50%), linear-gradient(180deg, #f0f2f5 0%, #e8e9ec 50%, #f0f2f5 100%)",
        }}
      />

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 40 }).map((_, i) => {
          const r1 = seededRandom(i * 7 + 1);
          const r2 = seededRandom(i * 13 + 2);
          const r3 = seededRandom(i * 19 + 3);
          const r4 = seededRandom(i * 23 + 4);
          const r5 = seededRandom(i * 31 + 5);
          const r6 = seededRandom(i * 37 + 6);
          const r7 = seededRandom(i * 41 + 7);
          return (
            <motion.div
              key={`light-${i}`}
              className="absolute rounded-full"
              style={{
                width: `${r1 * 3 + 1}px`,
                height: `${r2 * 3 + 1}px`,
                left: `${r3 * 100}%`,
                top: `${50 + r4 * 40}%`,
                background: `rgba(212,175,55,${r5 * 0.3 + 0.1})`,
              }}
              animate={{
                opacity: [0.2, 0.8, 0.2],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: r6 * 3 + 2,
                repeat: Infinity,
                delay: r7 * 5,
              }}
            />
          );
        })}
      </div>

      <motion.div
        style={{ y: bgY }}
        className="absolute bottom-0 left-0 right-0 h-[40%] pointer-events-none"
      >
        <div
          className="absolute inset-0"
          style={{
            background: isDark
              ? "linear-gradient(0deg, rgba(212,175,55,0.03) 0%, transparent 100%)"
              : "linear-gradient(0deg, rgba(212,175,55,0.02) 0%, transparent 100%)",
          }}
        />
        {[20, 35, 50, 65, 80].map((left, i) => (
          <div
            key={`building-${i}`}
            className={cn(
              "absolute bottom-0",
              isDark ? "bg-white/[0.02]" : "bg-black/[0.02]"
            )}
            style={{
              left: `${left}%`,
              width: `${30 + i * 10}px`,
              height: `${60 + i * 20}px`,
              borderRadius: "4px 4px 0 0",
            }}
          />
        ))}
      </motion.div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span
            className={cn(
              "inline-block text-sm font-semibold tracking-[0.2em] uppercase mb-4",
              isDark ? "text-[#D4AF37]" : "text-[#4B5320]"
            )}
          >
            {dt.label || "LOCATIONS"}
          </span>
          <h2
            className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tight bg-clip-text text-transparent"
            style={{
              backgroundImage: isDark
                ? "linear-gradient(135deg, #ffffff 0%, #D4AF37 50%, #ffffff 100%)"
                : "linear-gradient(135deg, #1a1a1a 0%, #4B5320 50%, #1a1a1a 100%)",
            }}
          >
            {dt.title || "DUBAI IS YOURS"}
          </h2>
        </motion.div>

        <div className="relative min-h-[300px] sm:min-h-[350px]">
          <motion.div
            className="absolute text-3xl sm:text-4xl z-20"
            style={{ left: carX, top: "50%", translateY: "-50%" }}
          >
            <span className="drop-shadow-lg">🏎️</span>
            <div
              className="absolute -left-2 top-1/2 -translate-y-1/2 w-8 h-1 rounded-full opacity-60"
              style={{
                background: isDark
                  ? "linear-gradient(90deg, transparent, rgba(212,175,55,0.5))"
                  : "linear-gradient(90deg, transparent, rgba(75,83,32,0.4))",
              }}
            />
          </motion.div>

          <div
            className={cn(
              "absolute left-0 right-0 top-1/2 h-[2px] -translate-y-1/2",
              isDark
                ? "bg-gradient-to-r from-white/5 via-white/10 to-white/5"
                : "bg-gradient-to-r from-black/5 via-black/10 to-black/5"
            )}
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="relative"
          >
            {locations.map((loc) => (
              <motion.div
                key={loc.name}
                variants={labelVariant}
                className="absolute hidden sm:block"
                style={{ left: loc.x, top: "50%", transform: "translate(-50%, -50%)" }}
              >
                <div className="flex flex-col items-center gap-1">
                  <div
                    className={cn(
                      "w-3 h-3 rounded-full border-2",
                      isDark
                        ? "border-[#D4AF37] bg-[#D4AF37]/30"
                        : "border-[#4B5320] bg-[#4B5320]/20"
                    )}
                  />
                  <div
                    className={cn(
                      "px-3 py-1.5 rounded-lg backdrop-blur-sm text-xs font-bold tracking-widest whitespace-nowrap",
                      isDark
                        ? "bg-white/10 text-white border border-white/10"
                        : "bg-white/80 text-gray-800 border border-black/[0.06]"
                    )}
                  >
                    {loc.name}
                  </div>
                </div>
              </motion.div>
            ))}

            {locations.map((loc) => (
              <motion.div
                key={`mob-${loc.name}`}
                variants={labelVariant}
                className="absolute sm:hidden"
                style={{
                  left: `${parseFloat(loc.x) * 0.9 + 5}%`,
                  top: `${40 + locations.indexOf(loc) * 12}%`,
                }}
              >
                <div className="flex items-center gap-2">
                  <MapPin
                    className={cn(
                      "w-4 h-4",
                      isDark ? "text-[#D4AF37]" : "text-[#4B5320]"
                    )}
                  />
                  <span
                    className={cn(
                      "text-xs font-bold tracking-wider",
                      isDark ? "text-white/80" : "text-gray-700"
                    )}
                  >
                    {loc.name}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
