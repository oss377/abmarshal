"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

const fleetT = (t: any) => t.fleet || {};

const categories = [
  {
    slug: "luxury",
    brand: "Rolls Royce",
    model: "Ghost",
    price: "AED 2,999",
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=800&q=80",
    wide: true,
  },
  {
    slug: "suv",
    brand: "Mercedes",
    model: "GLE 63 AMG",
    price: "AED 1,299",
    image: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=800&q=80",
    wide: false,
  },
  {
    slug: "sports",
    brand: "BMW",
    model: "M4 Competition",
    price: "AED 899",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80",
    wide: false,
  },
  {
    slug: "supercar",
    brand: "Lamborghini",
    model: "Huracán EVO",
    price: "AED 1,499",
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80",
    wide: false,
  },
  {
    slug: "sedan",
    brand: "Tesla",
    model: "Model S Plaid",
    price: "AED 699",
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80",
    wide: false,
  },
  {
    slug: "convertible",
    brand: "Porsche",
    model: "911 Cabriolet",
    price: "AED 1,199",
    image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=80",
    wide: false,
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
} as const;

const cardVariant = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
} as const;

export default function FleetSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === "dark";
  const ft = fleetT(t);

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
              ? "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(75,83,32,0.08) 0%, transparent 60%)"
              : "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(75,83,32,0.04) 0%, transparent 60%)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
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
            {ft.chooseTitle || "CHOOSE YOUR MACHINE"}
          </span>
          <h2
            className={cn(
              "text-3xl sm:text-4xl lg:text-5xl font-bold mb-4",
              isDark ? "text-white" : "text-gray-900"
            )}
          >
            {ft.chooseTitle || "CHOOSE YOUR MACHINE"}
          </h2>
          <p
            className={cn(
              "max-w-2xl mx-auto text-lg",
              isDark ? "text-gray-400" : "text-gray-600"
            )}
          >
            {ft.subtitle || "From everyday luxury to unforgettable supercars."}
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          {categories.map((car, i) => {
            const catName = (t.categories as any)?.[car.slug] || car.brand;
            return (
              <motion.div
                key={car.slug}
                variants={cardVariant}
                className={cn(
                  i === 0 && "sm:col-span-2 lg:col-span-2 lg:row-span-2"
                )}
              >
                <Link href={`/cars?category=${car.slug}`}>
                  <div
                    className={cn(
                      "group relative rounded-2xl overflow-hidden border transition-all duration-500 premium-card cursor-pointer",
                      "hover:-translate-y-2 hover:shadow-2xl",
                      i === 0 ? "h-[320px] sm:h-full sm:min-h-[400px]" : "h-[320px]",
                      isDark
                        ? "border-white/[0.06] bg-[#111111] hover:border-[#D4AF37]/30"
                        : "border-black/[0.06] bg-white hover:border-[#4B5320]/30 hover:shadow-black/10"
                    )}
                  >
                    <div className="absolute inset-0 overflow-hidden">
                      <Image
                        src={car.image}
                        alt={`${car.brand} ${car.model}`}
                        fill
                        className={cn(
                          "object-cover transition-transform duration-700 ease-out",
                          "group-hover:scale-110"
                        )}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div
                        className={cn(
                          "absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent",
                          "transition-opacity duration-500",
                          "group-hover:from-black/90"
                        )}
                      />
                      <div
                        className={cn(
                          "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700",
                          "bg-gradient-to-r from-transparent via-white/[0.06] to-transparent"
                        )}
                        style={{
                          animation: "none",
                        }}
                      />
                    </div>

                    <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
                      <div className="relative z-10">
                        <span
                          className={cn(
                            "inline-block text-xs font-semibold tracking-widest uppercase mb-2 px-3 py-1 rounded-full backdrop-blur-md",
                            isDark
                              ? "bg-white/10 text-white/80"
                              : "bg-white/20 text-white/90"
                          )}
                        >
                          {catName}
                        </span>
                        <h3
                          className={cn(
                            "text-2xl sm:text-3xl font-bold text-white mb-1"
                          )}
                        >
                          {car.brand}
                        </h3>
                        <p className="text-white/70 text-lg mb-4">
                          {car.model}
                        </p>
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-[#D4AF37] text-xl font-bold">
                              {car.price}
                            </span>
                            <span className="text-white/50 text-sm ml-1">
                              /day
                            </span>
                          </div>
                          <span
                            className={cn(
                              "inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300",
                              "text-white group-hover:text-[#D4AF37] group-hover:gap-3"
                            )}
                          >
                            {ft.viewCar || "VIEW CAR"}
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
