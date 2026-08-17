"use client";

import { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Shield,
  Clock,
  MapPin,
  Headphones,
  Star,
  ChevronRight,
  Check,
  CreditCard,
  Award,
  Zap,
  MessageCircle,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { CATEGORIES } from "@/lib/constants";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
};

const categoryIcons: Record<string, string> = {
  economy: "🚗",
  sedan: "🚙",
  suv: "🚐",
  luxury: "🏎️",
  sports: "🏁",
  supercar: "⚡",
  convertible: "☀️",
  "7-seater": "👥",
};

const categoryDescriptions: Record<string, Record<string, string>> = {
  economy: {
    en: "Fuel-efficient and affordable — perfect for everyday city driving.",
    ar: "موفرة للوقت ومناسبة للسعر — مثالية للقيادة اليومية في المدينة.",
    fr: "Économe et abordable — parfaite pour la conduite quotidienne en ville.",
  },
  sedan: {
    en: "Comfortable and stylish vehicles ideal for business and leisure.",
    ar: "سيارات مريحة وأنيقة مثالية للعمل والترفيه.",
    fr: "Véhicules confortables et élégants idéaux pour les voyages d'affaires.",
  },
  suv: {
    en: "Spacious and powerful SUVs built for adventures and families.",
    ar: "سيارات دفع رباعي واسعة وقوية مصممة للمغامرات والعائلات.",
    fr: "SUV spacieux et puissants conçus pour les aventures familiales.",
  },
  luxury: {
    en: "Premium hand-crafted interiors and cutting-edge technology.",
    ar: "ديكورات فاخرة يدوية الصنع وأحدث التقنيات.",
    fr: "Intérieurs artisanaux premium et technologie de pointe.",
  },
  sports: {
    en: "High-performance machines with heart-pounding acceleration.",
    ar: "آلات عالية الأداء بتسارع مذهل.",
    fr: "Machines haute performance avec une accélération palpitante.",
  },
  supercar: {
    en: "Head-turning exotics — the pinnacle of automotive engineering.",
    ar: "سيارات استثنائية تلفت الأنظار — قمة الهندسة السياراتية.",
    fr: "Exotiques sensationnelles — le summum de l'ingénierie automobile.",
  },
  convertible: {
    en: "Open-top driving under the Dubai sun for an unforgettable experience.",
    ar: "قيادة مكشوفة تحت شمس دبي لتجربة لا تُنسى.",
    fr: "Conduite décapotable sous le soleil de Dubaï pour une expérience inoubliable.",
  },
  "7-seater": {
    en: "Room for the whole crew with ample space and comfort.",
    ar: "مساحة للطاقم بأكمله مع راحة وسعة.",
    fr: "De l'espace pour tout l'équipage avec confort et spaciousité.",
  },
};

const categoryKeys: Record<string, string> = {
  economy: "economy",
  sedan: "sedan",
  suv: "suv",
  luxury: "luxury",
  sports: "sports",
  supercar: "supercar",
  convertible: "convertible",
  "7-seater": "sevenSeater",
};

export function CategoriesSection() {
  const { theme } = useTheme();
  const { t, locale } = useI18n();
  const isDark = theme === "dark";

  return (
    <section className={cn("relative py-24 px-4 sm:px-6 lg:px-8", isDark ? "bg-[#0a0a0a]" : "bg-[#f8f9fa]")}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className={cn("inline-block text-sm font-semibold tracking-widest uppercase mb-4", isDark ? "text-[#8BC34A]" : "text-[#4B5320]")}>
            {t.categories.sectionLabel}
          </span>
          <h2 className={cn("text-3xl sm:text-4xl lg:text-5xl font-bold mb-4", isDark ? "text-white" : "text-gray-900")}>
            {t.categories.title}{" "}
            <span className="text-[#D4AF37]">{t.categories.titleHighlight}</span>
          </h2>
          <p className={cn("max-w-2xl mx-auto text-lg", isDark ? "text-gray-400" : "text-gray-600")}>
            {t.categories.subtitle}
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={staggerContainer}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {CATEGORIES.map((category) => {
            const desc = categoryDescriptions[category.slug];
            return (
              <motion.div key={category.slug} variants={fadeUp}>
                <Link href={`/cars?category=${category.slug}`}>
                  <div
                    className={cn(
                      "group relative rounded-2xl border p-6 sm:p-8 h-full",
                      "transition-all duration-300 cursor-pointer overflow-hidden",
                      isDark
                        ? "border-white/5 bg-[#111111] hover:border-[#8BC34A]/30 hover:bg-[#1a1a1a]"
                        : "border-black/[0.06] bg-white hover:border-[#4B5320]/20 hover:shadow-lg hover:shadow-black/5"
                    )}
                  >
                    <div className={cn(
                      "absolute inset-0 bg-gradient-to-br to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300",
                      isDark ? "from-[#8BC34A]/5" : "from-[#4B5320]/5"
                    )} />
                    <div className="relative z-10">
                      <span className="text-4xl sm:text-5xl block mb-4 group-hover:animate-scale-bounce transition-transform">
                        {categoryIcons[category.slug] || "🚗"}
                      </span>
                      <h3 className={cn("text-lg sm:text-xl font-bold mb-2 transition-colors", isDark ? "text-white group-hover:text-[#8BC34A]" : "text-gray-900 group-hover:text-[#4B5320]")}>
                        {t.categories[categoryKeys[category.slug] as keyof typeof t.categories] as string || category.name}
                      </h3>
                      <p className={cn("text-sm leading-relaxed mb-4", isDark ? "text-gray-400" : "text-gray-500")}>
                        {desc?.[locale] || desc?.en || "Premium vehicles for every need."}
                      </p>
                      <span className="inline-flex items-center gap-1 text-[#D4AF37] text-sm font-semibold group-hover:gap-2 transition-all">
                        {t.categories.viewCars} <ChevronRight className="w-4 h-4" />
                      </span>
                    </div>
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

const features = [
  { icon: Shield, titleKey: "premiumFleet" as const },
  { icon: CreditCard, titleKey: "transparentPricing" as const },
  { icon: Headphones, titleKey: "support247" as const },
  { icon: Clock, titleKey: "flexibleRental" as const },
  { icon: Zap, titleKey: "easyBooking" as const },
  { icon: MapPin, titleKey: "dubaiCoverage" as const },
];

export function WhyChooseSection() {
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === "dark";

  return (
    <section className={cn("relative py-24 px-4 sm:px-6 lg:px-8", isDark ? "bg-[#111111]" : "bg-white")}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#D4AF37] text-sm font-semibold tracking-widest uppercase mb-4">
            {t.whyChoose.sectionLabel}
          </span>
          <h2 className={cn("text-3xl sm:text-4xl lg:text-5xl font-bold mb-4", isDark ? "text-white" : "text-gray-900")}>
            {t.whyChoose.title}{" "}
            <span className={isDark ? "text-[#8BC34A]" : "text-[#4B5320]"}>{t.whyChoose.titleHighlight}</span>
          </h2>
          <p className={cn("max-w-2xl mx-auto text-lg", isDark ? "text-gray-400" : "text-gray-600")}>
            {t.whyChoose.subtitle}
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            const fData = t.whyChoose[feature.titleKey];
            return (
              <motion.div
                key={feature.titleKey}
                variants={fadeUp}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={cn(
                  "group relative rounded-2xl p-8 backdrop-blur-md transition-all duration-300",
                  isDark
                    ? "bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#8BC34A]/20"
                    : "bg-[#f8f9fa] border border-black/[0.06] hover:bg-white hover:border-[#4B5320]/20 hover:shadow-lg"
                )}
              >
                <div className={cn(
                  "w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-colors",
                  isDark ? "bg-[#8BC34A]/10 group-hover:bg-[#8BC34A]/20" : "bg-[#4B5320]/10 group-hover:bg-[#4B5320]/15"
                )}>
                  <Icon className={cn("w-7 h-7", isDark ? "text-[#8BC34A]" : "text-[#4B5320]")} />
                </div>
                <h3 className={cn("text-xl font-bold mb-2", isDark ? "text-white" : "text-gray-900")}>
                  {fData.title}
                </h3>
                <p className={cn("leading-relaxed", isDark ? "text-gray-400" : "text-gray-500")}>
                  {fData.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === "dark";
  const steps = [t.howItWorks.step1, t.howItWorks.step2, t.howItWorks.step3, t.howItWorks.step4];

  return (
    <section className={cn("relative py-24 px-4 sm:px-6 lg:px-8", isDark ? "bg-[#0a0a0a]" : "bg-[#f8f9fa]")}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className={cn("inline-block text-sm font-semibold tracking-widest uppercase mb-4", isDark ? "text-[#8BC34A]" : "text-[#4B5320]")}>
            {t.howItWorks.sectionLabel}
          </span>
          <h2 className={cn("text-3xl sm:text-4xl lg:text-5xl font-bold mb-4", isDark ? "text-white" : "text-gray-900")}>
            {t.howItWorks.title}{" "}
            <span className="text-[#D4AF37]">{t.howItWorks.titleHighlight}</span>
          </h2>
          <p className={cn("max-w-2xl mx-auto text-lg", isDark ? "text-gray-400" : "text-gray-600")}>
            {t.howItWorks.subtitle}
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={staggerContainer}
          className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6"
        >
          {/* Connecting line */}
          <div className={cn(
            "hidden lg:block absolute top-[3.5rem] left-[12%] right-[12%] h-[2px]",
            isDark
              ? "bg-gradient-to-r from-[#8BC34A]/20 via-[#8BC34A]/40 to-[#8BC34A]/20"
              : "bg-gradient-to-r from-[#4B5320]/15 via-[#4B5320]/30 to-[#4B5320]/15"
          )} />

          {steps.map((step, i) => (
            <motion.div key={i} variants={scaleIn} className="relative flex flex-col items-center text-center">
              <div className="relative z-10 mb-6">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className={cn(
                    "w-16 h-16 rounded-full flex items-center justify-center shadow-lg",
                    isDark
                      ? "bg-[#8BC34A] shadow-[#8BC34A]/25"
                      : "bg-[#4B5320] shadow-[#4B5320]/25"
                  )}
                >
                  <span className="text-xl font-black text-white">
                    {i + 1}
                  </span>
                </motion.div>
              </div>
              <h3 className={cn("text-lg font-bold mb-2", isDark ? "text-white" : "text-gray-900")}>
                {step.title}
              </h3>
              <p className={cn("text-sm", isDark ? "text-gray-400" : "text-gray-500")}>{step.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const dubaiLocations = [
  { name: "Dubai Marina", descEn: "Waterfront pickup with stunning marina views and easy access to JBR.", descAr: "استلام على الواجهة البحرية مع إطلالات خلابة على المارينا.", descFr: "Prise en charge en front de mer avec des vues magnifiques." },
  { name: "Downtown Dubai", descEn: "Steps from Burj Khalifa and Dubai Mall — the heart of the city.", descAr: "على بعد خطوات من برج خليفة ودبي مول — قلب المدينة.", descFr: "À deux pas du Burj Khalifa et du Dubai Mall — le cœur de la ville." },
  { name: "Dubai Airport", descEn: "Terminal pickup and drop-off for seamless arrivals and departures.", descAr: "استلام وتسليم في المحطة للوصول والرحلات السلسة.", descFr: "Prise en charge et restitution en terminal pour des arrivées fluides." },
  { name: "Business Bay", descEn: "Central district hub for corporate travelers and professionals.", descAr: "مركز المنطقة المركزية للمسافرين التجاريين والمحترفين.", descFr: "Centre névralgique pour les voyageurs d'affaires." },
  { name: "Palm Jumeirah", descEn: "Island pickup for luxury stays and beachside adventures.", descAr: "استلام على الجزيرة لإقامات فاخرة ومغامرات شاطئية.", descFr: "Prise en charge sur l'île pour des séjours de luxe." },
  { name: "JBR", descEn: "Beachfront collection point in the lively Jumeirah Beach Residence.", descAr: "نقطة استلام على الشاطئ في جميرا بيتش ريزيدنس النابضة بالحياة.", descFr: "Point de collecte en bord de plage à Jumeirah Beach Residence." },
];

export function DubaiLocationsSection() {
  const { theme } = useTheme();
  const { t, locale } = useI18n();
  const isDark = theme === "dark";

  const getDesc = (loc: typeof dubaiLocations[0]) => {
    if (locale === "ar") return loc.descAr;
    if (locale === "fr") return loc.descFr;
    return loc.descEn;
  };

  return (
    <section className={cn("relative py-24 px-4 sm:px-6 lg:px-8", isDark ? "bg-[#111111]" : "bg-white")}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#D4AF37] text-sm font-semibold tracking-widest uppercase mb-4">
            {t.locations.sectionLabel}
          </span>
          <h2 className={cn("text-3xl sm:text-4xl lg:text-5xl font-bold mb-4", isDark ? "text-white" : "text-gray-900")}>
            {t.locations.title}{" "}
            <span className={isDark ? "text-[#8BC34A]" : "text-[#4B5320]"}>{t.locations.titleHighlight}</span>
          </h2>
          <p className={cn("max-w-2xl mx-auto text-lg", isDark ? "text-gray-400" : "text-gray-600")}>
            {t.locations.subtitle}
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {dubaiLocations.map((location) => (
            <motion.div
              key={location.name}
              variants={fadeUp}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className={cn(
                "group rounded-2xl p-6 border transition-all duration-300",
                isDark
                  ? "border-white/5 bg-[#0a0a0a] hover:border-[#D4AF37]/20 hover:bg-[#1a1a1a]"
                  : "border-black/[0.06] bg-[#f8f9fa] hover:border-[#4B5320]/20 hover:bg-white hover:shadow-lg"
              )}
            >
              <div className="flex items-start gap-4">
                <div className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors",
                  isDark ? "bg-[#D4AF37]/10 group-hover:bg-[#D4AF37]/20" : "bg-[#D4A843]/10 group-hover:bg-[#D4A843]/15"
                )}>
                  <MapPin className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <div>
                  <h3 className={cn("text-lg font-bold mb-1", isDark ? "text-white" : "text-gray-900")}>
                    {location.name}
                  </h3>
                  <p className={cn("text-sm leading-relaxed", isDark ? "text-gray-400" : "text-gray-500")}>
                    {getDesc(location)}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function PromoBannerSection() {
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === "dark";

  return (
    <section className="px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
        variants={fadeUp}
        transition={{ duration: 0.6 }}
        className={cn(
          "max-w-7xl mx-auto rounded-3xl overflow-hidden",
          "bg-gradient-to-r from-[#8BC34A] via-[#7CB342] to-[#689F38] p-8 sm:p-12 lg:p-16",
          "flex flex-col sm:flex-row items-center justify-between gap-8"
        )}
      >
        <div className="text-center sm:text-left">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0a0a0a] mb-3">
            {t.promo.title}
          </h2>
          <p className="text-[#0a0a0a]/70 text-lg max-w-xl">
            {t.promo.description.replace("{code}", t.promo.code)}
          </p>
        </div>
        <Link
          href="/cars"
          className="inline-flex items-center gap-2 rounded-full px-8 py-4 bg-[#0a0a0a] text-white font-bold text-lg hover:bg-[#1a1a1a] transition-colors shrink-0"
        >
          {t.promo.bookNow} <ChevronRight className="w-5 h-5" />
        </Link>
      </motion.div>
    </section>
  );
}

function FAQItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [open, setOpen] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className={cn(
      "rounded-2xl overflow-hidden border transition-colors",
      isDark ? "border-white/5 bg-[#111111]" : "border-black/[0.06] bg-white"
    )}>
      <button
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "w-full flex items-center justify-between p-6 text-left transition-colors",
          isDark ? "hover:bg-white/5" : "hover:bg-gray-50"
        )}
      >
        <span className={cn("font-semibold text-lg pr-4", isDark ? "text-white" : "text-gray-900")}>
          {question}
        </span>
        <ChevronRight
          className={cn(
            "w-5 h-5 shrink-0 transition-transform duration-300",
            isDark ? "text-[#8BC34A]" : "text-[#4B5320]",
            open && "rotate-90"
          )}
        />
      </button>
      <div
        className={cn(
          "overflow-hidden transition-all duration-300",
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <p className={cn("px-6 pb-6 leading-relaxed", isDark ? "text-gray-400" : "text-gray-600")}>{answer}</p>
      </div>
    </div>
  );
}

export function FAQSection() {
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === "dark";
  const faqs = [t.faq.q1, t.faq.q2, t.faq.q3, t.faq.q4, t.faq.q5];

  return (
    <section className={cn("relative py-24 px-4 sm:px-6 lg:px-8", isDark ? "bg-[#0a0a0a]" : "bg-[#f8f9fa]")}>
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className={cn("inline-block text-sm font-semibold tracking-widest uppercase mb-4", isDark ? "text-[#8BC34A]" : "text-[#4B5320]")}>
            {t.faq.sectionLabel}
          </span>
          <h2 className={cn("text-3xl sm:text-4xl lg:text-5xl font-bold mb-4", isDark ? "text-white" : "text-gray-900")}>
            {t.faq.title}{" "}
            <span className="text-[#D4AF37]">{t.faq.titleHighlight}</span>
          </h2>
          <p className={cn("max-w-xl mx-auto text-lg", isDark ? "text-gray-400" : "text-gray-600")}>
            {t.faq.subtitle}
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={staggerContainer}
          className="space-y-4"
        >
          {faqs.map((faq) => (
            <motion.div key={faq.question} variants={fadeUp}>
              <FAQItem question={faq.question} answer={faq.answer} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function CTASection() {
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === "dark";

  return (
    <section className={cn("relative py-24 px-4 sm:px-6 lg:px-8", isDark ? "bg-[#111111]" : "bg-white")}>
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
        >
          <Star className="w-10 h-10 text-[#D4AF37] mx-auto mb-6 animate-scale-bounce" />
          <h2 className={cn("text-3xl sm:text-4xl lg:text-5xl font-bold mb-6", isDark ? "text-white" : "text-gray-900")}>
            {t.cta.title}{" "}
            <span className={isDark ? "text-[#8BC34A]" : "text-[#4B5320]"}>{t.cta.titleHighlight}</span>
          </h2>
          <p className={cn("text-lg max-w-2xl mx-auto mb-10", isDark ? "text-gray-400" : "text-gray-600")}>
            {t.cta.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/cars"
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-8 py-4 font-bold text-lg transition-all duration-300",
                isDark
                  ? "bg-[#8BC34A] text-[#0a0a0a] hover:bg-[#9CCC65]"
                  : "bg-[#4B5320] text-white hover:bg-[#556B2F]"
              )}
            >
              <Award className="w-5 h-5" />
              {t.cta.browseFleet}
            </Link>
            <Link
              href="https://wa.me/971500000000"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-8 py-4 font-bold text-lg transition-all duration-300",
                isDark
                  ? "border-2 border-[#D4AF37]/40 text-[#D4AF37] hover:bg-[#D4AF37]/10"
                  : "border-2 border-[#4B5320]/30 text-[#4B5320] hover:bg-[#4B5320]/5"
              )}
            >
              <MessageCircle className="w-5 h-5" />
              {t.cta.chatWhatsapp}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
