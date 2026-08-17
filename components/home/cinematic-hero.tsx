"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Search,
  Calendar,
  MapPin,
  ChevronRight,
  Car,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { LOCATIONS } from "@/lib/constants";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const CAR_TYPES = [
  "Luxury",
  "SUV",
  "Sports",
  "Supercar",
  "Sedan",
  "Convertible",
] as const;

const SCENE_COUNT = 8;

function useAnimatedCounter(target: number, duration: number, active: boolean) {
  const [value, setValue] = useState(0);
  const rafRef = useRef<number>(0);
  const startRef = useRef<number | null>(null);

  useEffect(() => {
    if (!active) return;
    let cancelled = false;
    const animate = (ts: number) => {
      if (cancelled) return;
      if (startRef.current === null) startRef.current = ts;
      const elapsed = ts - startRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafRef.current);
      startRef.current = null;
    };
  }, [target, duration, active]);

  return value;
}

export default function CinematicHero() {
  const { theme } = useTheme();
  const { t } = useI18n();
  const router = useRouter();
  const isDark = theme === "dark";

  const [pickupLocation, setPickupLocation] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [carType, setCarType] = useState("");

  const containerRef = useRef<HTMLDivElement>(null);
  const [scene, setScene] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(
      Math.floor(v * SCENE_COUNT),
      SCENE_COUNT - 1
    );
    setScene(idx);
  });

  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const carOpacity = useTransform(progress, [0, 0.05, 0.15, 0.25], [0.08, 0.2, 0.6, 1]);
  const carScale = useTransform(progress, [0, 0.2, 0.5], [0.85, 0.95, 1]);
  const carTilt = useTransform(progress, [0.55, 0.62, 0.68, 0.75], [0, -3, 2, 0]);
  const carX = useTransform(progress, [0.25, 0.7], [40, -120]);
  const carExitOpacity = useTransform(progress, [0.7, 0.82], [1, 0]);
  const carExitX = useTransform(progress, [0.7, 0.82], [0, -300]);

  const headlightOpacity = useTransform(progress, [0.08, 0.18], [0, 1]);
  const headlightWidth = useTransform(progress, [0.15, 0.3], [60, 500]);
  const headlightSpread = useTransform(progress, [0.15, 0.3], [20, 120]);

  const roadOpacity = useTransform(progress, [0.12, 0.28], [0, 1]);
  const roadSpeed = useTransform(progress, [0.3, 0.7], [0, 1]);

  const bgParallax = useTransform(progress, [0.25, 0.7], [0, -400]);
  const bgOpacity = useTransform(progress, [0.1, 0.25, 0.65, 0.8], [0, 0.8, 0.8, 0.3]);

  const lightSweepX = useTransform(progress, [0.22, 0.32], [-200, 300]);

  const smokeOpacity = useTransform(progress, [0.55, 0.6, 0.68, 0.72], [0, 0.6, 0.5, 0]);

  const textOpacity = useTransform(progress, [0.78, 0.88], [0, 1]);
  const textY = useTransform(progress, [0.78, 0.88], [60, 0]);

  const bookingOpacity = useTransform(progress, [0.85, 0.93], [0, 1]);
  const bookingY = useTransform(progress, [0.85, 0.93], [80, 0]);

  const statsOpacity = useTransform(progress, [0.9, 0.96], [0, 1]);
  const statsY = useTransform(progress, [0.9, 0.96], [40, 0]);

  const dotsOpacity = useTransform(progress, [0.05, 0.12], [0, 0.8]);

  const titleLine1Opacity = useTransform(progress, [0.78, 0.85], [0, 1]);
  const titleLine1Y = useTransform(progress, [0.78, 0.85], [80, 0]);
  const titleLine2Opacity = useTransform(progress, [0.82, 0.89], [0, 1]);
  const titleLine2Y = useTransform(progress, [0.82, 0.89], [80, 0]);
  const subtitleOpacity = useTransform(progress, [0.86, 0.92], [0, 1]);
  const subtitleY = useTransform(progress, [0.86, 0.92], [40, 0]);
  const ctaOpacity = useTransform(progress, [0.89, 0.95], [0, 1]);
  const ctaY = useTransform(progress, [0.89, 0.95], [30, 0]);

  const vibrationX = useTransform(
    progress,
    [0.08, 0.09, 0.1, 0.11, 0.12],
    [0, -1, 1, -0.5, 0]
  );

  const [statsActive, setStatsActive] = useState(false);
  useMotionValueEvent(progress, "change", (v) => {
    setStatsActive(v >= 0.92);
  });

  const statVehicles = useAnimatedCounter(200, 2000, statsActive);
  const statCustomers = useAnimatedCounter(10000, 2500, statsActive);
  const statLocations = useAnimatedCounter(15, 1500, statsActive);

  const [carVibrate, setCarVibrate] = useState(false);
  useMotionValueEvent(progress, "change", (v) => {
    setCarVibrate(v >= 0.08 && v < 0.18);
  });

  const handleSearch = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const params = new URLSearchParams();
      if (pickupLocation) params.set("pickup", pickupLocation);
      if (pickupDate) params.set("pickupDate", pickupDate);
      if (returnDate) params.set("returnDate", returnDate);
      if (carType) params.set("category", carType.toLowerCase());
      router.push(`/cars?${params.toString()}`);
    },
    [pickupLocation, pickupDate, returnDate, carType, router]
  );

  const [shakeX, setShakeX] = useState(0);
  const [shakeY, setShakeY] = useState(0);
  useMotionValueEvent(progress, "change", (v) => {
    if (v >= 0.55 && v <= 0.68) {
      setShakeX((Math.random() - 0.5) * 6);
      setShakeY((Math.random() - 0.5) * 4);
    } else {
      setShakeX(0);
      setShakeY(0);
    }
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const section = containerRef.current;
    if (!section) return;
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
      },
    });

    const roadLines = section.querySelectorAll<HTMLElement>(".road-line");
    roadLines.forEach((line) => {
      tl.to(
        line,
        {
          y: -200,
          repeat: -1,
          ease: "none",
          duration: 1,
        },
        0
      );
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative" style={{ height: "800vh" }}>
      <div
        className={cn(
          "sticky top-0 h-screen overflow-hidden",
          isDark ? "bg-[#0a0a0a]" : "bg-[#f8f9fa]"
        )}
        style={{
          transform: `translate(${shakeX}px, ${shakeY}px)`,
          willChange: "transform",
        }}
      >
        {/* Layer 0: Base dark background */}
        <div className="absolute inset-0 bg-[#0a0a0a]" />

        {/* Layer 1: City skyline - Dubai night */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ opacity: bgOpacity, x: bgParallax, willChange: "transform" }}
        >
          <svg
            className="absolute bottom-0 left-0 w-[200%] h-[70%]"
            viewBox="0 0 2400 500"
            preserveAspectRatio="none"
          >
            {/* Burj Khalifa */}
            <rect x="800" y="20" width="18" height="480" fill={isDark ? "#1a1a2e" : "#d1d5db"} opacity="0.4" />
            <rect x="803" y="0" width="12" height="30" fill={isDark ? "#1a1a2e" : "#d1d5db"} opacity="0.3" />
            <polygon points="809,0 803,30 815,30" fill={isDark ? "#1a1a2e" : "#d1d5db"} opacity="0.25" />

            {/* Buildings cluster 1 */}
            <rect x="600" y="180" width="40" height="320" fill={isDark ? "#16162a" : "#c8ccd4"} opacity="0.35" />
            <rect x="650" y="120" width="50" height="380" fill={isDark ? "#1e1e35" : "#bfc3cb"} opacity="0.3" />
            <rect x="710" y="200" width="35" height="300" fill={isDark ? "#14142a" : "#c4c8d0"} opacity="0.25" />
            <rect x="760" y="150" width="30" height="350" fill={isDark ? "#1a1a2e" : "#c0c4cc"} opacity="0.3" />

            {/* Buildings cluster 2 - right */}
            <rect x="900" y="160" width="55" height="340" fill={isDark ? "#181830" : "#c2c6ce"} opacity="0.35" />
            <rect x="965" y="100" width="45" height="400" fill={isDark ? "#1c1c34" : "#bcc0c8"} opacity="0.3" />
            <rect x="1020" y="220" width="60" height="280" fill={isDark ? "#151530" : "#c6cad2"} opacity="0.28" />
            <rect x="1090" y="180" width="38" height="320" fill={isDark ? "#1a1a32" : "#c0c4cc"} opacity="0.32" />
            <rect x="1140" y="140" width="50" height="360" fill={isDark ? "#171730" : "#bec2ca"} opacity="0.3" />

            {/* Buildings cluster 3 - far right */}
            <rect x="1200" y="200" width="42" height="300" fill={isDark ? "#16162e" : "#c8ccd4"} opacity="0.25" />
            <rect x="1260" y="160" width="55" height="340" fill={isDark ? "#1c1c32" : "#bfc3cb"} opacity="0.3" />
            <rect x="1330" y="240" width="35" height="260" fill={isDark ? "#14142c" : "#c4c8d0"} opacity="0.22" />

            {/* More left side */}
            <rect x="400" y="260" width="45" height="240" fill={isDark ? "#1a1a2e" : "#c2c6ce"} opacity="0.25" />
            <rect x="460" y="200" width="50" height="300" fill={isDark ? "#181830" : "#bcc0c8"} opacity="0.3" />
            <rect x="520" y="230" width="40" height="270" fill={isDark ? "#16162c" : "#c6cad2"} opacity="0.28" />

            {/* Far left */}
            <rect x="200" y="300" width="60" height="200" fill={isDark ? "#1a1a2e" : "#c8ccd4"} opacity="0.2" />
            <rect x="280" y="270" width="45" height="230" fill={isDark ? "#16162e" : "#bcc0c8"} opacity="0.22" />
            <rect x="340" y="310" width="40" height="190" fill={isDark ? "#1c1c32" : "#c2c6ce"} opacity="0.18" />

            {/* Tiny lights on buildings */}
            {[...Array(60)].map((_, i) => (
              <rect
                key={`blight-${i}`}
                x={150 + Math.round(Math.sin(i * 7.3) * 600 + 700)}
                y={100 + Math.round(((i * 17) % 350))}
                width="2"
                height="2"
                fill="#D4A843"
                opacity={0.15 + (i % 3) * 0.1}
              />
            ))}
          </svg>

          {/* City ambient glow */}
          <div
            className="absolute bottom-[20%] left-[30%] w-[500px] h-[300px] rounded-full animate-city-glow"
            style={{
              background: isDark
                ? "radial-gradient(ellipse, rgba(212,168,67,0.08) 0%, transparent 70%)"
                : "radial-gradient(ellipse, rgba(212,168,67,0.05) 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute bottom-[25%] left-[55%] w-[400px] h-[250px] rounded-full animate-city-glow"
            style={{
              background: isDark
                ? "radial-gradient(ellipse, rgba(75,83,32,0.1) 0%, transparent 70%)"
                : "radial-gradient(ellipse, rgba(75,83,32,0.06) 0%, transparent 70%)",
              animationDelay: "2s",
            }}
          />
        </motion.div>

        {/* Layer 2: Road surface */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 pointer-events-none"
          style={{ opacity: roadOpacity, height: "45%", willChange: "transform" }}
        >
          {/* Road base */}
          <div
            className="absolute inset-0"
            style={{
              background: isDark
                ? "linear-gradient(180deg, transparent 0%, #111118 20%, #0d0d14 100%)"
                : "linear-gradient(180deg, transparent 0%, #9ca3af 20%, #6b7280 100%)",
            }}
          />

          {/* Road perspective lines */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{
              perspective: "600px",
              perspectiveOrigin: "50% 0%",
            }}
          >
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2"
              style={{
                width: "2px",
                height: "100%",
                background: isDark
                  ? "repeating-linear-gradient(180deg, rgba(212,168,67,0.6) 0px, rgba(212,168,67,0.6) 30px, transparent 30px, transparent 60px)"
                  : "repeating-linear-gradient(180deg, rgba(255,255,255,0.8) 0px, rgba(255,255,255,0.8) 30px, transparent 30px, transparent 60px)",
                transform: "rotateX(65deg)",
                transformOrigin: "top center",
              }}
            >
              {[...Array(8)].map((_, i) => (
                <div
                  key={`road-line-${i}`}
                  className="road-line absolute w-full"
                  style={{
                    height: "30px",
                    top: `${i * 75}px`,
                    background: isDark
                      ? "rgba(212,168,67,0.5)"
                      : "rgba(255,255,255,0.7)",
                  }}
                />
              ))}
            </div>

            {/* Road edge lines */}
            <div
              className="absolute top-0"
              style={{
                left: "30%",
                width: "1px",
                height: "100%",
                background: isDark
                  ? "linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.08) 30%, rgba(255,255,255,0.03) 100%)"
                  : "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.15) 30%, rgba(0,0,0,0.05) 100%)",
                transform: "perspective(600px) rotateY(15deg)",
                transformOrigin: "top left",
              }}
            />
            <div
              className="absolute top-0"
              style={{
                right: "30%",
                width: "1px",
                height: "100%",
                background: isDark
                  ? "linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.08) 30%, rgba(255,255,255,0.03) 100%)"
                  : "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.15) 30%, rgba(0,0,0,0.05) 100%)",
                transform: "perspective(600px) rotateY(-15deg)",
                transformOrigin: "top right",
              }}
            />
          </div>

          {/* Streetlight light trails */}
          {[0.2, 0.4, 0.6, 0.8].map((pos, i) => (
            <motion.div
              key={`trail-${i}`}
              className="absolute"
              style={{
                left: `${pos * 100}%`,
                top: "0",
                width: "3px",
                height: "100%",
                opacity: roadSpeed,
                willChange: "transform",
              }}
            >
              <div
                className="w-full h-full"
                style={{
                  background: isDark
                    ? `linear-gradient(180deg, transparent 0%, rgba(212,168,67,${0.15 - i * 0.03}) 40%, transparent 100%)`
                    : `linear-gradient(180deg, transparent 0%, rgba(212,168,67,${0.1 - i * 0.02}) 40%, transparent 100%)`,
                }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Layer 3: The car */}
        <motion.div
          className="absolute pointer-events-none"
          style={{
            bottom: "28%",
            left: "50%",
            opacity: carOpacity,
            scale: carScale,
            rotateZ: carTilt,
            x: carX,
            willChange: "transform",
          }}
        >
          <motion.div
            style={{
              x: carExitX,
              opacity: carExitOpacity,
            }}
          >
            <motion.div style={{ x: carVibrate ? vibrationX : 0 }}>
            <div className="relative" style={{ perspective: "1000px" }}>
              {/* Car shadow */}
              <div
                className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-80 h-10 blur-2xl rounded-full"
                style={{ background: "rgba(0,0,0,0.4)" }}
              />

              {/* Car reflection */}
              <div
                className="absolute top-full left-1/2 -translate-x-1/2 w-80 h-16 blur-md opacity-20"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(75,83,32,0.4) 0%, transparent 100%)",
                  transform: "scaleY(-1) translateX(-50%)",
                }}
              />

              {/* Car body */}
              <div className="relative w-80 h-32">
                {/* Underbody / chassis */}
                <div
                  className="absolute bottom-0 left-4 right-4 h-10 rounded-b-lg"
                  style={{
                    background: isDark
                      ? "linear-gradient(180deg, #1a1a2e 0%, #0d0d18 100%)"
                      : "linear-gradient(180deg, #374151 0%, #1f2937 100%)",
                  }}
                />

                {/* Main body */}
                <div
                  className="absolute bottom-6 left-0 right-0 h-16 rounded-[40%_40%_8%_8%]"
                  style={{
                    background: isDark
                      ? "linear-gradient(180deg, #2a2a40 0%, #1a1a30 40%, #12122a 100%)"
                      : "linear-gradient(180deg, #4b5563 0%, #374151 40%, #1f2937 100%)",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.5), 0 2px 8px rgba(0,0,0,0.3)",
                  }}
                />

                {/* Body accent line */}
                <div
                  className="absolute bottom-[2.1rem] left-6 right-6 h-[2px]"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent 0%, rgba(212,168,67,0.4) 30%, rgba(212,168,67,0.6) 50%, rgba(212,168,67,0.4) 70%, transparent 100%)",
                  }}
                />

                {/* Windshield / cabin */}
                <div
                  className="absolute bottom-[2.4rem] left-12 right-12 h-14 rounded-t-[35%]"
                  style={{
                    background: isDark
                      ? "linear-gradient(180deg, rgba(30,40,80,0.7) 0%, rgba(15,15,30,0.9) 100%)"
                      : "linear-gradient(180deg, rgba(100,130,180,0.5) 0%, rgba(50,60,80,0.7) 100%)",
                    backdropFilter: "blur(2px)",
                  }}
                />

                {/* Window reflection */}
                <div
                  className="absolute bottom-[2.6rem] left-16 right-20 h-8 rounded-t-[30%]"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 60%)",
                  }}
                />

                {/* Headlights - front (right side) */}
                <motion.div
                  className="absolute -right-1 bottom-8 w-5 h-5 rounded-full"
                  style={{
                    opacity: headlightOpacity,
                    background: "radial-gradient(circle, #fef3c7 0%, #fbbf24 40%, #f59e0b 70%, transparent 100%)",
                    boxShadow:
                      "0 0 12px rgba(251,191,36,0.8), 0 0 24px rgba(251,191,36,0.4), 0 0 48px rgba(251,191,36,0.2)",
                  }}
                />
                {/* Headlight lens flare */}
                <motion.div
                  className="absolute -right-2 bottom-[1.6rem] w-8 h-3 rounded-full"
                  style={{
                    opacity: headlightOpacity,
                    background:
                      "radial-gradient(ellipse, rgba(251,191,36,0.3) 0%, transparent 70%)",
                  }}
                />

                {/* Tail lights - rear (left side) */}
                <div
                  className="absolute -left-1 bottom-8 w-4 h-4 rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, #ef4444 0%, #dc2626 50%, transparent 100%)",
                    boxShadow:
                      "0 0 8px rgba(239,68,68,0.6), 0 0 16px rgba(239,68,68,0.3)",
                  }}
                />

                {/* Wheels */}
                <div
                  className="absolute bottom-[-2px] left-8 w-8 h-8 rounded-full border-2"
                  style={{
                    borderColor: isDark ? "#444" : "#666",
                    background: isDark
                      ? "radial-gradient(circle, #333 30%, #1a1a1a 70%)"
                      : "radial-gradient(circle, #555 30%, #333 70%)",
                  }}
                >
                  <div
                    className={cn(
                      "absolute inset-1 rounded-full border",
                      isDark ? "border-gray-600" : "border-gray-400"
                    )}
                  />
                </div>
                <div
                  className="absolute bottom-[-2px] right-8 w-8 h-8 rounded-full border-2"
                  style={{
                    borderColor: isDark ? "#444" : "#666",
                    background: isDark
                      ? "radial-gradient(circle, #333 30%, #1a1a1a 70%)"
                      : "radial-gradient(circle, #555 30%, #333 70%)",
                  }}
                >
                  <div
                    className={cn(
                      "absolute inset-1 rounded-full border",
                      isDark ? "border-gray-600" : "border-gray-400"
                    )}
                  />
                </div>

                {/* Roof highlight */}
                <div
                  className="absolute bottom-[3.2rem] left-16 right-16 h-2 rounded-t-full"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.06) 50%, transparent 100%)",
                  }}
                />

                {/* Light sweep across body */}
                <motion.div
                  className="absolute inset-0 rounded-[40%_40%_8%_8%] overflow-hidden"
                  style={{ opacity: headlightOpacity }}
                >
                  <motion.div
                    className="absolute top-0 h-full w-20"
                    style={{
                      x: lightSweepX,
                      background:
                        "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.08) 50%, transparent 100%)",
                      transform: "skewX(-15deg)",
                      willChange: "transform",
                    }}
                  />
                </motion.div>
              </div>

              {/* Headlight beams */}
              <motion.div
                className="absolute top-12 -right-4 pointer-events-none"
                style={{
                  width: headlightWidth,
                  height: headlightSpread,
                  opacity: headlightOpacity,
                  willChange: "transform",
                }}
              >
                <div
                  className="w-full h-full"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(251,191,36,0.5) 0%, rgba(251,191,36,0.15) 40%, transparent 100%)",
                    clipPath: "polygon(0 20%, 100% 0%, 100% 100%, 0 80%)",
                    filter: "blur(4px)",
                  }}
                />
              </motion.div>

              {/* Second headlight beam (lower) */}
              <motion.div
                className="absolute top-16 -right-4 pointer-events-none"
                style={{
                  width: headlightWidth,
                  height: headlightSpread,
                  opacity: headlightOpacity,
                  willChange: "transform",
                }}
              >
                <div
                  className="w-full h-full"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(251,191,36,0.3) 0%, rgba(251,191,36,0.1) 50%, transparent 100%)",
                    clipPath: "polygon(0 30%, 100% 10%, 100% 90%, 0 70%)",
                    filter: "blur(6px)",
                  }}
                />
              </motion.div>
            </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Layer 4: Headlight glow on road */}
        <motion.div
          className="absolute pointer-events-none"
          style={{
            bottom: "10%",
            left: "45%",
            opacity: headlightOpacity,
            willChange: "transform",
          }}
        >
          <div
            className="w-[600px] h-[200px]"
            style={{
              background:
                "radial-gradient(ellipse 70% 100% at 30% 50%, rgba(251,191,36,0.15) 0%, transparent 70%)",
              filter: "blur(20px)",
            }}
          />
        </motion.div>

        {/* Layer 5: Atmospheric effects */}
        {/* Fog particles */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ opacity: roadOpacity }}
        >
          {[...Array(6)].map((_, i) => (
            <div
              key={`fog-${i}`}
              className="absolute rounded-full animate-fog"
              style={{
                width: `${120 + i * 40}px`,
                height: `${40 + i * 10}px`,
                bottom: `${20 + i * 5}%`,
                left: `${10 + i * 14}%`,
                background: isDark
                  ? "radial-gradient(ellipse, rgba(255,255,255,0.03) 0%, transparent 70%)"
                  : "radial-gradient(ellipse, rgba(0,0,0,0.03) 0%, transparent 70%)",
                animationDelay: `${i * 1.5}s`,
                animationDuration: `${6 + i * 2}s`,
              }}
            />
          ))}
        </motion.div>

        {/* Tire smoke particles during drift */}
        <motion.div
          className="absolute pointer-events-none"
          style={{ opacity: smokeOpacity, bottom: "24%", left: "42%", willChange: "transform" }}
        >
          {[...Array(8)].map((_, i) => (
            <div
              key={`smoke-${i}`}
              className="absolute rounded-full animate-smoke"
              style={{
                width: `${8 + i * 3}px`,
                height: `${8 + i * 3}px`,
                background: isDark
                  ? "rgba(200,200,200,0.15)"
                  : "rgba(100,100,100,0.1)",
                left: `${i * 15}px`,
                bottom: `${i * 8}px`,
                animationDelay: `${i * 0.2}s`,
              }}
            />
          ))}
        </motion.div>

        {/* Light trails */}
        <motion.div
          className="absolute inset-0 pointer-events-none overflow-hidden"
          style={{ opacity: roadSpeed }}
        >
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={`lt-${i}`}
              className="absolute h-[1px]"
              style={{
                top: `${35 + i * 5}%`,
                left: "100%",
                width: "200px",
                background: `linear-gradient(90deg, transparent, rgba(212,168,67,${0.2 - i * 0.04}), transparent)`,
                animation: `speedLine ${2.5 + i * 0.5}s linear infinite`,
                animationDelay: `${i * 0.7}s`,
                willChange: "transform",
              }}
            />
          ))}
        </motion.div>

        {/* Layer 6: Typography overlay */}
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
          style={{
            opacity: textOpacity,
            willChange: "transform",
          }}
        >
          {/* Badge */}
          <motion.div
            className="mb-6"
            style={{ opacity: textOpacity, y: textY }}
          >
            <div
              className={cn(
                "inline-flex items-center gap-2 px-5 py-2.5 rounded-full border backdrop-blur-sm",
                isDark
                  ? "border-[#4B5320]/30 bg-[#4B5320]/10"
                  : "border-[#4B5320]/20 bg-[#4B5320]/5"
              )}
            >
              <Sparkles className="w-4 h-4 text-gold animate-scale-bounce" />
              <span
                className={cn(
                  "text-sm font-medium tracking-wide uppercase",
                  isDark ? "text-[#8BC34A]" : "text-[#4B5320]"
                )}
              >
                {t.hero.badge}
              </span>
              <Sparkles
                className="w-4 h-4 text-gold animate-scale-bounce"
                style={{ animationDelay: "0.5s" }}
              />
            </div>
          </motion.div>

          {/* Main headline */}
          <div className="text-center mb-6">
            <motion.h1
              className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight leading-[1.05]"
              style={{ opacity: titleLine1Opacity, y: titleLine1Y }}
            >
              <span className={cn("block", isDark ? "text-white" : "text-gray-900")}>
                {t.hero.titleLine1}
              </span>
            </motion.h1>
            <motion.h1
              className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight leading-[1.05] mt-1"
              style={{ opacity: titleLine2Opacity, y: titleLine2Y }}
            >
              <span className="relative block">
                <span
                  className="bg-clip-text text-transparent animate-gradient"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, #22573c 0%, #4B5320 25%, #D4A843 50%, #6B8E23 75%, #22573c 100%)",
                    backgroundSize: "200% 200%",
                  }}
                >
                  {t.hero.titleLine2}
                </span>
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-light-sweep"
                    style={{ animationDelay: "1s", animationDuration: "4s" }}
                  />
                </div>
              </span>
            </motion.h1>
          </div>

          {/* Subtitle */}
          <motion.p
            className={cn(
              "max-w-2xl mx-auto text-lg sm:text-xl mb-10 leading-relaxed text-center px-4",
              isDark ? "text-gray-400" : "text-gray-600"
            )}
            style={{ opacity: subtitleOpacity, y: subtitleY }}
          >
            {t.hero.subtitle}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pointer-events-auto"
            style={{ opacity: ctaOpacity, y: ctaY }}
          >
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

        {/* Layer 7: Booking bar */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 z-30 pointer-events-auto"
          style={{ opacity: bookingOpacity, y: bookingY, willChange: "transform" }}
        >
          <div
            className={cn(
              "mx-auto max-w-6xl px-4 sm:px-6 pb-8 pt-4"
            )}
          >
            <form
              onSubmit={handleSearch}
              className={cn(
                "rounded-3xl p-5 sm:p-6 backdrop-blur-2xl transition-all duration-300",
                isDark
                  ? "border border-white/[0.08] shadow-2xl shadow-black/40"
                  : "border border-black/[0.06] shadow-2xl shadow-black/8"
              )}
              style={{
                background: isDark
                  ? "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)"
                  : "linear-gradient(135deg, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.55) 100%)",
              }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-end">
                {/* Pickup Location */}
                <div className="lg:col-span-1">
                  <label
                    className={cn(
                      "block text-xs font-medium mb-1.5 uppercase tracking-wider",
                      isDark ? "text-gray-400" : "text-gray-500"
                    )}
                  >
                    {t.hero.pickupLocation}
                  </label>
                  <div className="relative">
                    <MapPin
                      className={cn(
                        "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4",
                        isDark ? "text-[#8BC34A]" : "text-[#4B5320]"
                      )}
                    />
                    <select
                      value={pickupLocation}
                      onChange={(e) => setPickupLocation(e.target.value)}
                      className={cn(
                        "w-full pl-10 pr-4 py-2.5 rounded-xl text-sm appearance-none cursor-pointer transition-colors focus:outline-none",
                        isDark
                          ? "bg-white/5 border border-white/10 text-white focus:border-[#4B5320]/50 focus:bg-white/[0.07]"
                          : "bg-white/60 border border-black/10 text-gray-800 focus:border-[#4B5320]/40 focus:bg-white/80"
                      )}
                    >
                      <option value="" className={isDark ? "bg-[#1a1a1a]" : "bg-white"}>
                        {t.hero.selectLocation}
                      </option>
                      {LOCATIONS.map((loc) => (
                        <option
                          key={loc}
                          value={loc}
                          className={isDark ? "bg-[#1a1a1a]" : "bg-white"}
                        >
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Car Type */}
                <div className="lg:col-span-1">
                  <label
                    className={cn(
                      "block text-xs font-medium mb-1.5 uppercase tracking-wider",
                      isDark ? "text-gray-400" : "text-gray-500"
                    )}
                  >
                    Car Type
                  </label>
                  <div className="relative">
                    <Car
                      className={cn(
                        "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4",
                        isDark ? "text-[#8BC34A]" : "text-[#4B5320]"
                      )}
                    />
                    <select
                      value={carType}
                      onChange={(e) => setCarType(e.target.value)}
                      className={cn(
                        "w-full pl-10 pr-4 py-2.5 rounded-xl text-sm appearance-none cursor-pointer transition-colors focus:outline-none",
                        isDark
                          ? "bg-white/5 border border-white/10 text-white focus:border-[#4B5320]/50 focus:bg-white/[0.07]"
                          : "bg-white/60 border border-black/10 text-gray-800 focus:border-[#4B5320]/40 focus:bg-white/80"
                      )}
                    >
                      <option value="" className={isDark ? "bg-[#1a1a1a]" : "bg-white"}>
                        All Types
                      </option>
                      {CAR_TYPES.map((type) => (
                        <option
                          key={type}
                          value={type}
                          className={isDark ? "bg-[#1a1a1a]" : "bg-white"}
                        >
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Pickup Date */}
                <div className="lg:col-span-1">
                  <label
                    className={cn(
                      "block text-xs font-medium mb-1.5 uppercase tracking-wider",
                      isDark ? "text-gray-400" : "text-gray-500"
                    )}
                  >
                    {t.hero.pickupDate}
                  </label>
                  <div className="relative">
                    <Calendar
                      className={cn(
                        "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4",
                        isDark ? "text-[#8BC34A]" : "text-[#4B5320]"
                      )}
                    />
                    <input
                      type="date"
                      value={pickupDate}
                      onChange={(e) => setPickupDate(e.target.value)}
                      min={new Date().toISOString().split("T")[0]}
                      className={cn(
                        "w-full pl-10 pr-4 py-2.5 rounded-xl text-sm transition-colors focus:outline-none",
                        isDark
                          ? "bg-white/5 border border-white/10 text-white focus:border-[#4B5320]/50 focus:bg-white/[0.07] [color-scheme:dark]"
                          : "bg-white/60 border border-black/10 text-gray-800 focus:border-[#4B5320]/40 focus:bg-white/80 [color-scheme:light]"
                      )}
                    />
                  </div>
                </div>

                {/* Return Date */}
                <div className="lg:col-span-1">
                  <label
                    className={cn(
                      "block text-xs font-medium mb-1.5 uppercase tracking-wider",
                      isDark ? "text-gray-400" : "text-gray-500"
                    )}
                  >
                    {t.hero.returnDate}
                  </label>
                  <div className="relative">
                    <Calendar
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/70"
                    />
                    <input
                      type="date"
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      min={pickupDate || new Date().toISOString().split("T")[0]}
                      className={cn(
                        "w-full pl-10 pr-4 py-2.5 rounded-xl text-sm transition-colors focus:outline-none",
                        isDark
                          ? "bg-white/5 border border-white/10 text-white focus:border-[#4B5320]/50 focus:bg-white/[0.07] [color-scheme:dark]"
                          : "bg-white/60 border border-black/10 text-gray-800 focus:border-[#4B5320]/40 focus:bg-white/80 [color-scheme:light]"
                      )}
                    />
                  </div>
                </div>

                {/* Search Button */}
                <div className="lg:col-span-2 flex items-end">
                  <button
                    type="submit"
                    className={cn(
                      "w-full flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 active:scale-[0.97]",
                      "bg-gradient-to-r from-[#4B5320] to-[#D4A843] text-white",
                      "hover:from-[#6B8E23] hover:to-[#E5C46B] hover:shadow-lg hover:shadow-[#4B5320]/25"
                    )}
                  >
                    <Search className="w-4 h-4" />
                    {t.hero.searchCars}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 z-30 pointer-events-none"
          style={{ opacity: statsOpacity, y: statsY, willChange: "transform" }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-4">
            <div
              className={cn(
                "grid grid-cols-2 md:grid-cols-4 gap-4 rounded-2xl p-4 backdrop-blur-xl",
                isDark
                  ? "bg-white/[0.03] border border-white/[0.06]"
                  : "bg-white/40 border border-black/[0.04]"
              )}
            >
              {[
                { value: `${statVehicles}+`, label: t.stats.vehicles.label },
                { value: `${statCustomers.toLocaleString()}+`, label: t.stats.customers.label },
                { value: "24/7", label: t.stats.support.label },
                { value: `${statLocations}+`, label: t.stats.locations.label },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-xl sm:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#6B8E23] to-[#D4A843] stat-number">
                    {stat.value}
                  </div>
                  <div className={cn("text-[10px] sm:text-xs mt-0.5 uppercase tracking-wider", isDark ? "text-gray-500" : "text-gray-500")}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Layer 8: Scene progress dots */}
        <motion.div
          className="absolute right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3"
          style={{ opacity: dotsOpacity }}
        >
          {Array.from({ length: SCENE_COUNT }).map((_, i) => (
            <div
              key={`dot-${i}`}
              className={cn(
                "rounded-full transition-all duration-500",
                scene === i
                  ? "w-2.5 h-2.5 bg-gold shadow-lg shadow-gold/40"
                  : "w-1.5 h-1.5",
                scene > i
                  ? isDark
                    ? "bg-white/30"
                    : "bg-black/20"
                  : isDark
                  ? "bg-white/10"
                  : "bg-black/10"
              )}
            />
          ))}
        </motion.div>

        {/* Scene label */}
        <motion.div
          className="absolute right-6 top-1/2 z-40"
          style={{ opacity: dotsOpacity, transform: "translateY(60px)" }}
        >
          <span
            className={cn(
              "text-[10px] font-mono uppercase tracking-widest",
              isDark ? "text-white/20" : "text-black/15"
            )}
          >
            {scene + 1}/{SCENE_COUNT}
          </span>
        </motion.div>

        {/* Vignette overlay */}
        <div
          className="absolute inset-0 pointer-events-none z-20"
          style={{
            background: isDark
              ? "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 0%, rgba(0,0,0,0.6) 100%)"
              : "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 0%, rgba(0,0,0,0.15) 100%)",
          }}
        />

        {/* Film grain texture */}
        <div
          className="absolute inset-0 pointer-events-none z-20 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundSize: "128px 128px",
          }}
        />

        {/* Cinematic letterbox bars */}
        <motion.div
          className="absolute top-0 left-0 right-0 z-25 pointer-events-none"
          style={{
            height: "5%",
            opacity: useTransform(progress, [0, 0.15, 0.75, 0.85], [0, 0.6, 0.6, 0]),
          }}
        >
          <div
            className="w-full h-full"
            style={{ background: "linear-gradient(180deg, black 0%, transparent 100%)" }}
          />
        </motion.div>
        <motion.div
          className="absolute bottom-0 left-0 right-0 z-25 pointer-events-none"
          style={{
            height: "5%",
            opacity: useTransform(progress, [0, 0.15, 0.75, 0.85], [0, 0.6, 0.6, 0]),
          }}
        >
          <div
            className="w-full h-full"
            style={{ background: "linear-gradient(0deg, black 0%, transparent 100%)" }}
          />
        </motion.div>
      </div>
    </div>
  );
}
