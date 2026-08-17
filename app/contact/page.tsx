"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

export default function ContactPage() {
  const { addToast } = useToast();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { t } = useI18n();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      addToast(t.contact.validation.enterName, "error");
      return;
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      addToast(t.contact.validation.enterEmail, "error");
      return;
    }
    if (!formData.message.trim()) {
      addToast(t.contact.validation.enterMessage, "error");
      return;
    }

    setLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setLoading(false);
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    addToast(
      t.contact.validation.messageSent,
      "success"
    );
  };

  const contactInfo = [
    {
      icon: Phone,
      label: t.contact.contactLabels.phone,
      value: "+971 50 123 4567",
      href: "tel:+971501234567",
      description: t.contact.contactDesc.callAnytime,
    },
    {
      icon: MessageCircle,
      label: t.contact.contactLabels.whatsapp,
      value: "+971 50 123 4567",
      href: "https://wa.me/971501234567",
      description: t.contact.contactDesc.quickWhatsapp,
    },
    {
      icon: Mail,
      label: t.contact.contactLabels.email,
      value: "info@lioncarrental.com",
      href: "mailto:info@lioncarrental.com",
      description: t.contact.contactDesc.reply24h,
    },
    {
      icon: MapPin,
      label: t.contact.contactLabels.address,
      value: "Sheikh Zayed Road, Dubai, UAE",
      href: "https://maps.google.com/?q=Sheikh+Zayed+Road+Dubai",
      description: t.contact.contactDesc.visitBranch,
    },
    {
      icon: Clock,
      label: t.contact.contactLabels.hours,
      value: "24/7 — Every Day",
      href: null,
      description: t.contact.contactDesc.includingHolidays,
    },
  ];

  const faqs = [
    {
      question: t.faq.q1.question,
      answer: t.faq.q1.answer,
    },
    {
      question: t.faq.q2.question,
      answer: t.faq.q2.answer,
    },
    {
      question: t.faq.q3.question,
      answer: t.faq.q3.answer,
    },
  ];

  return (
    <div className={cn("min-h-screen transition-colors", isDark ? "bg-[#0a0a0a]" : "bg-[#f8f9fa]")}>
      {/* Header */}
      <section className={cn("relative overflow-hidden border-b transition-colors", isDark ? "border-[#1a1a1a] bg-[#0d0d0d]" : "border-gray-200 bg-[#f0f1f3]")}>
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <nav className={cn("mb-6 flex items-center gap-2 text-sm", isDark ? "text-gray-500" : "text-gray-400")}>
            <Link href="/" className={cn("transition-colors", isDark ? "hover:text-gray-300" : "hover:text-gray-600")}>
              {t.contact.breadcrumbHome}
            </Link>
            <span>/</span>
            <span className={cn(isDark ? "text-gray-300" : "text-gray-600")}>{t.contact.breadcrumbContact}</span>
          </nav>
          <h1 className={cn("text-4xl font-bold tracking-tight sm:text-5xl", isDark ? "text-white" : "text-gray-900")}>
            {t.contact.getInTouch} <span className="text-[#8BC34A]">{t.about.titleHighlight}</span>
          </h1>
          <p className={cn("mt-4 max-w-2xl text-lg", isDark ? "text-gray-400" : "text-gray-500")}>
            {t.contact.subtitle}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-5">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className={cn("rounded-2xl border p-6 sm:p-8", isDark ? "border-white/10 bg-[#111111]" : "border-black/10 bg-white")}>
                <h2 className={cn("mb-2 text-xl font-bold", isDark ? "text-white" : "text-gray-900")}>
                  {t.contact.sendMessage}
                </h2>
                <p className={cn("mb-8 text-sm", isDark ? "text-gray-400" : "text-gray-500")}>
                  {t.contact.sendMessageSubtitle}
                </p>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className={cn("mb-1.5 block text-sm font-medium", isDark ? "text-gray-300" : "text-gray-600")}>
                        {t.contact.fullName} <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder={t.contact.placeholders.name}
                        className={cn(
                          "w-full rounded-xl border px-4 py-3 text-sm transition-colors",
                          isDark ? "border-white/10 bg-[#0a0a0a] text-white placeholder:text-gray-600" : "border-black/10 bg-[#f8f9fa] text-gray-900 placeholder:text-gray-400",
                          "focus:border-[#4B5320] focus:outline-none focus:ring-1 focus:ring-[#4B5320]/40"
                        )}
                      />
                    </div>
                    <div>
                      <label className={cn("mb-1.5 block text-sm font-medium", isDark ? "text-gray-300" : "text-gray-600")}>
                        {t.contact.emailAddress} <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder={t.contact.placeholders.email}
                        className={cn(
                          "w-full rounded-xl border px-4 py-3 text-sm transition-colors",
                          isDark ? "border-white/10 bg-[#0a0a0a] text-white placeholder:text-gray-600" : "border-black/10 bg-[#f8f9fa] text-gray-900 placeholder:text-gray-400",
                          "focus:border-[#4B5320] focus:outline-none focus:ring-1 focus:ring-[#4B5320]/40"
                        )}
                      />
                    </div>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className={cn("mb-1.5 block text-sm font-medium", isDark ? "text-gray-300" : "text-gray-600")}>
                        {t.contact.phoneNumber}
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder={t.contact.placeholders.phone}
                        className={cn(
                          "w-full rounded-xl border px-4 py-3 text-sm transition-colors",
                          isDark ? "border-white/10 bg-[#0a0a0a] text-white placeholder:text-gray-600" : "border-black/10 bg-[#f8f9fa] text-gray-900 placeholder:text-gray-400",
                          "focus:border-[#4B5320] focus:outline-none focus:ring-1 focus:ring-[#4B5320]/40"
                        )}
                      />
                    </div>
                    <div>
                      <label className={cn("mb-1.5 block text-sm font-medium", isDark ? "text-gray-300" : "text-gray-600")}>
                        {t.contact.subject}
                      </label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className={cn(
                          "w-full appearance-none rounded-xl border px-4 py-3 text-sm transition-colors",
                          isDark ? "border-white/10 bg-[#0a0a0a] text-white" : "border-black/10 bg-[#f8f9fa] text-gray-900",
                          "focus:border-[#4B5320] focus:outline-none focus:ring-1 focus:ring-[#4B5320]/40"
                        )}
                      >
                        <option value="">{t.contact.subject}</option>
                        <option value="booking">{t.contact.subjectOptions.booking}</option>
                        <option value="pricing">{t.contact.subjectOptions.pricing}</option>
                        <option value="fleet">{t.contact.subjectOptions.fleet}</option>
                        <option value="support">{t.contact.subjectOptions.support}</option>
                        <option value="partnership">{t.contact.subjectOptions.partnership}</option>
                        <option value="other">{t.contact.subjectOptions.other}</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className={cn("mb-1.5 block text-sm font-medium", isDark ? "text-gray-300" : "text-gray-600")}>
                      {t.contact.message} <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder={t.contact.placeholders.msg}
                      className={cn(
                        "w-full resize-none rounded-xl border px-4 py-3 text-sm transition-colors",
                        isDark ? "border-white/10 bg-[#0a0a0a] text-white placeholder:text-gray-600" : "border-black/10 bg-[#f8f9fa] text-gray-900 placeholder:text-gray-400",
                        "focus:border-[#4B5320] focus:outline-none focus:ring-1 focus:ring-[#4B5320]/40"
                      )}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className={cn(
                      "inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition-all sm:w-auto",
                      loading
                        ? "cursor-not-allowed bg-[#4B5320]/50 text-white/50"
                        : "bg-[#4B5320] text-white hover:bg-[#5a6328]"
                    )}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        {t.contact.sending}
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        {t.contact.sendMsg}
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6 lg:col-span-2">
              {/* Contact Info Cards */}
              {contactInfo.map((item) => {
                const Icon = item.icon;

                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "flex items-start gap-4 rounded-xl border p-5 transition-colors cursor-pointer",
                      isDark ? "border-white/10 bg-[#111111] hover:border-[#4B5320]/40" : "border-black/10 bg-white hover:border-[#4B5320]/40"
                    )}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#4B5320]/20">
                      <Icon className="h-5 w-5 text-[#8BC34A]" />
                    </div>
                    <div>
                      <p className={cn("text-xs font-medium uppercase tracking-wider", isDark ? "text-gray-500" : "text-gray-400")}>
                        {item.label}
                      </p>
                      <p className={cn("mt-0.5 text-sm font-semibold", isDark ? "text-white" : "text-gray-900")}>
                        {item.value}
                      </p>
                      <p className={cn("mt-0.5 text-xs", isDark ? "text-gray-500" : "text-gray-400")}>
                        {item.description}
                      </p>
                    </div>
                  </a>
                ) : (
                  <div
                    key={item.label}
                    className={cn(
                      "flex items-start gap-4 rounded-xl border p-5 transition-colors",
                      isDark ? "border-white/10 bg-[#111111]" : "border-black/10 bg-white"
                    )}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#4B5320]/20">
                      <Icon className="h-5 w-5 text-[#8BC34A]" />
                    </div>
                    <div>
                      <p className={cn("text-xs font-medium uppercase tracking-wider", isDark ? "text-gray-500" : "text-gray-400")}>
                        {item.label}
                      </p>
                      <p className={cn("mt-0.5 text-sm font-semibold", isDark ? "text-white" : "text-gray-900")}>
                        {item.value}
                      </p>
                      <p className={cn("mt-0.5 text-xs", isDark ? "text-gray-500" : "text-gray-400")}>
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}

              {/* Google Maps Placeholder */}
              <div className={cn("overflow-hidden rounded-xl border", isDark ? "border-white/10 bg-[#111111]" : "border-black/10 bg-white")}>
                <div className={cn("flex aspect-video items-center justify-center", isDark ? "bg-[#0a0a0a]" : "bg-[#f8f9fa]")}>
                  <div className="text-center">
                    <MapPin className="mx-auto h-8 w-8 text-[#4B5320]/60" />
                    <p className={cn("mt-2 text-sm", isDark ? "text-gray-500" : "text-gray-400")}>
                      {t.contact.mapLabel}
                    </p>
                    <a
                      href="https://maps.google.com/?q=Sheikh+Zayed+Road+Dubai"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-xs text-[#8BC34A] hover:underline"
                    >
                      {t.contact.openMaps}
                    </a>
                  </div>
                </div>
              </div>

              {/* Quick FAQ */}
              <div className={cn("rounded-xl border p-5", isDark ? "border-white/10 bg-[#111111]" : "border-black/10 bg-white")}>
                <h3 className={cn("mb-4 text-sm font-bold uppercase tracking-wider", isDark ? "text-white" : "text-gray-900")}>
                  {t.contact.quickAnswers}
                </h3>
                <div className="space-y-4">
                  {faqs.map((faq) => (
                    <div key={faq.question}>
                      <p className={cn("text-sm font-medium", isDark ? "text-gray-300" : "text-gray-600")}>
                        {faq.question}
                      </p>
                      <p className={cn("mt-1 text-xs leading-relaxed", isDark ? "text-gray-500" : "text-gray-400")}>
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
                <Link
                  href="/#faq"
                  className="mt-4 block text-xs font-medium text-[#8BC34A] hover:underline"
                >
                  {t.contact.viewAllFaqs}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
