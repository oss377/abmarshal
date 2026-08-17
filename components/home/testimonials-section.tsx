"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

const testimonialsT = (t: any) => t.testimonials || {};

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
} as const;

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
  },
} as const;

export default function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === "dark";
  const tt = testimonialsT(t);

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
              ? "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(212,175,55,0.04) 0%, transparent 60%)"
              : "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(75,83,32,0.025) 0%, transparent 60%)",
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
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
            {tt.label || "TESTIMONIALS"}
          </span>
          <h2
            className={cn(
              "text-3xl sm:text-4xl lg:text-5xl font-bold",
              isDark ? "text-white" : "text-gray-900"
            )}
          >
            {tt.title || "WHAT OUR CLIENTS SAY"}
          </h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="relative"
        >
          <motion.div
            variants={fadeUp}
            className={cn(
              "relative rounded-3xl p-8 sm:p-12 lg:p-16 border",
              isDark
                ? "bg-white/[0.03] border-white/[0.06]"
                : "bg-[#f8f9fa] border-black/[0.06]"
            )}
          >
            <Quote
              className={cn(
                "absolute top-8 left-8 sm:top-10 sm:left-10 w-16 h-16 sm:w-24 sm:h-24 opacity-[0.08]",
                isDark ? "text-[#D4AF37]" : "text-[#4B5320]"
              )}
            />

            <div className="relative z-10">
              <motion.div variants={fadeUp} className="flex gap-1 mb-8 justify-center sm:justify-start">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]"
                  />
                ))}
              </motion.div>

              <motion.blockquote
                variants={fadeUp}
                className={cn(
                  "text-xl sm:text-2xl lg:text-3xl font-light leading-relaxed mb-10 text-center sm:text-left",
                  isDark ? "text-white/90" : "text-gray-800"
                )}
              >
                &ldquo;{tt.quote || "The car was perfect, the service was exceptional, and the entire experience felt effortless. From the moment I booked to the moment I returned the keys, everything was handled with professionalism and care."}&rdquo;
              </motion.blockquote>

              <motion.div
                variants={fadeUp}
                className="flex flex-col sm:flex-row items-center sm:items-end justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={cn(
                      "w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold",
                      isDark
                        ? "bg-[#4B5320]/20 text-[#8BC34A]"
                        : "bg-[#4B5320]/10 text-[#4B5320]"
                    )}
                  >
                    JM
                  </div>
                  <div className="text-center sm:text-left">
                    <div
                      className={cn(
                        "font-bold text-lg",
                        isDark ? "text-white" : "text-gray-900"
                      )}
                    >
                      {tt.name || "James Mitchell"}
                    </div>
                    <div
                      className={cn(
                        "text-sm",
                        isDark ? "text-gray-400" : "text-gray-500"
                      )}
                    >
                      {tt.rented || "Rented Lamborghini Huracán"}
                    </div>
                  </div>
                </div>

                <div
                  className={cn(
                    "flex items-center gap-2 text-sm px-4 py-2 rounded-full",
                    isDark
                      ? "bg-white/5 text-gray-400"
                      : "bg-gray-100 text-gray-500"
                  )}
                >
                  <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                  {tt.rating || "5.0"}
                </div>
              </motion.div>
            </div>

            <Quote
              className={cn(
                "absolute bottom-8 right-8 sm:bottom-10 sm:right-10 w-16 h-16 sm:w-24 sm:h-24 opacity-[0.08] rotate-180",
                isDark ? "text-[#D4AF37]" : "text-[#4B5320]"
              )}
            />
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="flex justify-center gap-2 mt-8"
          >
            <div
              className={cn(
                "w-10 h-1 rounded-full",
                isDark ? "bg-[#D4AF37]" : "bg-[#4B5320]"
              )}
            />
            <div
              className={cn(
                "w-3 h-1 rounded-full",
                isDark ? "bg-white/20" : "bg-black/10"
              )}
            />
            <div
              className={cn(
                "w-3 h-1 rounded-full",
                isDark ? "bg-white/20" : "bg-black/10"
              )}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
