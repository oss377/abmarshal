"use client";

import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";
import { cn } from "@/lib/utils";

export default function AboutPage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { t } = useI18n();

  const aboutValues = t.about.values;
  const aboutMilestones = t.about.milestones;
  const aboutFleetCategories = t.about.fleetCategories;
  const aboutLocations = t.about.dubaiLocations;

  return (
    <div className={cn("min-h-screen transition-colors", isDark ? "bg-[#0a0a0a]" : "bg-[#f8f9fa]")}>
      {/* Hero Banner */}
      <section className={cn("relative overflow-hidden border-b transition-colors", isDark ? "border-[#1a1a1a] bg-[#0d0d0d]" : "border-gray-200 bg-[#f0f1f3]")}>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&q=80')] bg-cover bg-center opacity-10" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full border border-[#4B5320]/40 bg-[#4B5320]/10 px-4 py-1.5 text-sm font-medium text-[#8BC34A]">
              {t.about.since2015}
            </span>
            <h1 className={cn("mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl", isDark ? "text-white" : "text-gray-900")}>
              {t.about.title}{" "}
              <span className="text-[#8BC34A]">{t.about.titleHighlight}</span>
            </h1>
            <p className={cn("mt-6 max-w-2xl text-lg leading-relaxed", isDark ? "text-gray-400" : "text-gray-500")}>
              {t.about.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <h2 className={cn("text-3xl font-bold sm:text-4xl", isDark ? "text-white" : "text-gray-900")}>
                {t.about.ourStory}{" "}
                <span className="text-[#8BC34A]">{t.about.howItAllBegan}</span>
              </h2>
              <div className={cn("mt-8 space-y-5 leading-relaxed", isDark ? "text-gray-400" : "text-gray-500")}>
                <p>{t.about.storyPara1}</p>
                <p>{t.about.storyPara2}</p>
                <p>{t.about.storyPara3}</p>
                <p>{t.about.storyPara4}</p>
              </div>
            </div>
            <div className="relative">
              <div className={cn("aspect-[4/5] overflow-hidden rounded-2xl border", isDark ? "border-white/10" : "border-black/10")}>
                <img
                  src="https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&q=80"
                  alt="Lion Car Rental premium fleet"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className={cn("absolute -bottom-6 -left-6 rounded-2xl border p-6 backdrop-blur-sm", isDark ? "border-white/10 bg-[#111111]" : "border-black/10 bg-white")}>
                <p className="text-2xl font-bold text-[#8BC34A]">9+</p>
                <p className={cn("text-sm", isDark ? "text-gray-400" : "text-gray-500")}>
                  {t.about.nineYearsLabel}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Cards */}
      <section className={cn("px-4 py-20 sm:px-6 lg:px-8 transition-colors", isDark ? "bg-[#111111]" : "bg-white")}>
        <div className="mx-auto max-w-7xl">
          <h2 className={cn("text-center text-3xl font-bold sm:text-4xl", isDark ? "text-white" : "text-gray-900")}>
            {t.about.missionVision}{" "}
            <span className="text-[#D4AF37]">{t.about.ourVision}</span>
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className={cn("rounded-2xl border p-8 transition-colors hover:border-[#4B5320]/40", isDark ? "border-white/10 bg-[#0a0a0a]" : "border-black/10 bg-[#f8f9fa]")}>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#4B5320]/20">
                <svg
                  className="h-6 w-6 text-[#8BC34A]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#8BC34A]">
                {t.about.ourMission}
              </h3>
              <p className={cn("mt-4 leading-relaxed", isDark ? "text-gray-400" : "text-gray-500")}>
                {t.about.missionText}
              </p>
            </div>
            <div className={cn("rounded-2xl border p-8 transition-colors hover:border-[#4B5320]/40", isDark ? "border-white/10 bg-[#0a0a0a]" : "border-black/10 bg-[#f8f9fa]")}>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#D4AF37]/20">
                <svg
                  className="h-6 w-6 text-[#D4AF37]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#D4AF37]">
                {t.about.ourVision}
              </h3>
              <p className={cn("mt-4 leading-relaxed", isDark ? "text-gray-400" : "text-gray-500")}>
                {t.about.visionText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className={cn("text-3xl font-bold sm:text-4xl", isDark ? "text-white" : "text-gray-900")}>
              {t.about.whyChoose}{" "}
              <span className="text-[#8BC34A]">{t.about.titleHighlight}</span>
            </h2>
            <p className={cn("mx-auto mt-4 max-w-2xl", isDark ? "text-gray-400" : "text-gray-500")}>
              {t.about.whyChooseSubtitle}
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {aboutValues.slice(0, 4).map((value, i) => (
              <div
                key={value.title}
                className={cn("rounded-2xl border p-6 transition-all hover:border-[#4B5320]/40", isDark ? "border-white/10 bg-[#111111] hover:bg-[#141414]" : "border-black/10 bg-white hover:bg-gray-50")}
              >
                <div className="mb-3 text-3xl font-bold text-[#4B5320]/40">
                  0{i + 1}
                </div>
                <h3 className={cn("text-lg font-bold", isDark ? "text-white" : "text-gray-900")}>{value.title}</h3>
                <p className={cn("mt-2 text-sm leading-relaxed", isDark ? "text-gray-400" : "text-gray-500")}>
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className={cn("px-4 py-20 sm:px-6 lg:px-8 transition-colors", isDark ? "bg-[#111111]" : "bg-white")}>
        <div className="mx-auto max-w-7xl">
          <h2 className={cn("text-center text-3xl font-bold sm:text-4xl", isDark ? "text-white" : "text-gray-900")}>
            {t.about.ourStory}{" "}
            <span className="text-[#D4AF37]">{t.about.howItAllBegan}</span>
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {aboutValues.map((value) => (
              <div
                key={value.title}
                className={cn("rounded-2xl border p-6 transition-colors hover:border-[#4B5320]/40", isDark ? "border-white/10 bg-[#0a0a0a]" : "border-black/10 bg-[#f8f9fa]")}
              >
                <h3 className="text-lg font-bold text-[#8BC34A]">
                  {value.title}
                </h3>
                <p className={cn("mt-3 text-sm leading-relaxed", isDark ? "text-gray-400" : "text-gray-500")}>
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Fleet Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className={cn("text-3xl font-bold sm:text-4xl", isDark ? "text-white" : "text-gray-900")}>
              {t.about.premiumFleet}
            </h2>
            <p className={cn("mx-auto mt-4 max-w-2xl", isDark ? "text-gray-400" : "text-gray-500")}>
              {t.about.fleetSubtitle}
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {aboutFleetCategories.map((category, idx) => {
              const images = [
                "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600&q=80",
                "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=600&q=80",
                "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&q=80",
              ];
              return (
                <div
                  key={category.title}
                  className={cn("group overflow-hidden rounded-2xl border", isDark ? "border-white/10 bg-[#111111]" : "border-black/10 bg-white")}
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={images[idx]}
                      alt={category.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <h3 className={cn("text-lg font-bold", isDark ? "text-white" : "text-gray-900")}>
                        {category.title}
                      </h3>
                      <span className="rounded-full bg-[#4B5320]/20 px-3 py-1 text-xs font-medium text-[#8BC34A]">
                        {category.count}
                      </span>
                    </div>
                    <p className={cn("mt-2 text-sm", isDark ? "text-gray-400" : "text-gray-500")}>
                      {category.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section className={cn("px-4 py-20 sm:px-6 lg:px-8 transition-colors", isDark ? "bg-[#111111]" : "bg-white")}>
        <div className="mx-auto max-w-4xl">
          <h2 className={cn("text-center text-3xl font-bold sm:text-4xl", isDark ? "text-white" : "text-gray-900")}>
            {t.about.ourJourney}{" "}
            <span className="text-[#D4AF37]">{t.about.howItAllBegan}</span>
          </h2>
          <div className="mt-12 space-y-8">
            {aboutMilestones.map((milestone, i) => (
              <div
                key={milestone.year}
                className="flex gap-6"
              >
                <div className="flex flex-col items-center">
                  <div className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#4B5320] text-sm font-bold text-[#8BC34A]", isDark ? "bg-[#0a0a0a]" : "bg-[#f8f9fa]")}>
                    {milestone.year.slice(2)}
                  </div>
                  {i < aboutMilestones.length - 1 && (
                    <div className="mt-2 w-0.5 flex-1 bg-[#4B5320]/30" />
                  )}
                </div>
                <div className="pb-8">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">
                    {milestone.year}
                  </span>
                  <h3 className={cn("mt-1 text-lg font-bold", isDark ? "text-white" : "text-gray-900")}>
                    {milestone.title}
                  </h3>
                  <p className={cn("mt-1 text-sm leading-relaxed", isDark ? "text-gray-400" : "text-gray-500")}>
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dubai Coverage Map Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className={cn("text-3xl font-bold sm:text-4xl", isDark ? "text-white" : "text-gray-900")}>
              {t.about.dubaiCoverage}
            </h2>
            <p className={cn("mx-auto mt-4 max-w-2xl", isDark ? "text-gray-400" : "text-gray-500")}>
              {t.about.coverageSubtitle}
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {aboutLocations.map((location) => (
              <div
                key={location}
                className={cn("flex items-center gap-3 rounded-xl border p-4 transition-colors hover:border-[#4B5320]/40", isDark ? "border-white/10 bg-[#111111]" : "border-black/10 bg-white")}
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#4B5320]/20">
                  <svg
                    className="h-4 w-4 text-[#8BC34A]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <span className={cn("text-sm font-medium", isDark ? "text-gray-300" : "text-gray-600")}>
                  {location}
                </span>
              </div>
            ))}
          </div>
          <div className={cn("mt-8 overflow-hidden rounded-2xl border", isDark ? "border-white/10 bg-[#111111]" : "border-black/10 bg-white")}>
            <div className="aspect-[21/9] w-full bg-[url('https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&q=80')] bg-cover bg-center opacity-30" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={cn("px-4 py-20 sm:px-6 lg:px-8 transition-colors", isDark ? "bg-[#111111]" : "bg-white")}>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className={cn("text-3xl font-bold sm:text-4xl", isDark ? "text-white" : "text-gray-900")}>
            {t.about.readyToExperience}{" "}
            <span className="text-[#8BC34A]">{t.about.titleHighlight}</span>
          </h2>
          <p className={cn("mx-auto mt-4 max-w-xl", isDark ? "text-gray-400" : "text-gray-500")}>
            {t.about.readySubtitle}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="/cars"
              className="inline-flex items-center justify-center rounded-full bg-[#4B5320] px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#5a6328]"
            >
              {t.about.browseOurFleet}
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-[#4B5320]/40 px-8 py-3.5 text-sm font-semibold text-[#8BC34A] transition-colors hover:bg-[#4B5320]/10"
            >
              {t.about.contactUs}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
