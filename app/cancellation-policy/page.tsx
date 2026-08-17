"use client";

import Link from "next/link";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

const cancellationTiers = [
  {
    timeframe: "More than 48 hours before pickup",
    refund: "Full refund",
    fee: "AED 0",
    description:
      "Cancel your reservation at no cost and receive a complete refund of any advance payment within 7 to 14 business days.",
    highlight: true,
  },
  {
    timeframe: "24 to 48 hours before pickup",
    refund: "Partial refund",
    fee: "1 day's rental",
    description:
      "A cancellation fee equivalent to one day's rental charge will be deducted from your refund. The remaining balance is returned within 7 to 14 business days.",
    highlight: false,
  },
  {
    timeframe: "Less than 24 hours before pickup",
    refund: "Limited refund",
    fee: "2 days' rental",
    description:
      "A cancellation fee equivalent to two days' rental applies. Any advance payment exceeding this amount will be refunded within 7 to 14 business days.",
    highlight: false,
  },
  {
    timeframe: "No-show",
    refund: "No refund",
    fee: "Full rental amount",
    description:
      "If you fail to appear at the designated pickup location and time without prior notice, the entire rental amount is forfeited. No refund will be issued.",
    highlight: false,
  },
];

const earlyReturnTiers = [
  {
    title: "Single Day Extensions",
    description:
      "If you originally booked for one day and do not extend or return on time, a late return fee equivalent to one full day's rental applies.",
  },
  {
    title: "Multi-Day Early Returns",
    description:
      "If you return the vehicle earlier than the scheduled return date, the unused days are not eligible for a refund. The original booking rate for the full rental period applies.",
  },
  {
    title: "No Partial Day Refunds",
    description:
      "Rentals are charged on a full-day basis. Returning a vehicle several hours early within the same rental day does not qualify for a partial-day refund.",
  },
];

const refundSteps = [
  {
    title: "Processing Time",
    description:
      "Refunds are processed within 7 to 14 business days from the date of confirmed cancellation. The actual time may vary depending on your bank or payment provider.",
  },
  {
    title: "Original Payment Method",
    description:
      "All refunds are issued to the original payment method used at the time of booking. We are unable to issue refunds to a different card or account.",
  },
  {
    title: "Security Deposits",
    description:
      "Refundable security deposits are released within 3 to 5 business days after satisfactory vehicle return. Any deductions for damage or fines will be communicated before processing.",
  },
  {
    title: "Company-Initiated Cancellations",
    description:
      "If we are unable to provide the reserved vehicle (e.g., due to damage, maintenance, or unavailability), a full refund will be issued and a comparable replacement vehicle will be offered where possible.",
  },
];

export default function CancellationPolicyPage() {
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === "dark";

  return (
    <div className={`min-h-screen ${isDark ? "bg-[#0a0a0a]" : "bg-gray-50"}`}>
      {/* Header */}
      <section className={`border-b ${isDark ? "border-[#1a1a1a] bg-[#0d0d0d]" : "border-gray-200 bg-white"}`}>
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <nav className="mb-6 flex items-center gap-2 text-sm text-gray-500">
            <Link href="/" className={`transition-colors ${isDark ? "hover:text-gray-300" : "hover:text-gray-700"}`}>
              {t.legal.home}
            </Link>
            <span>/</span>
            <span className={isDark ? "text-gray-300" : "text-gray-700"}>{t.legal.cancellationTitle}</span>
          </nav>
          <h1 className={`text-4xl font-bold tracking-tight sm:text-5xl ${isDark ? "text-white" : "text-gray-900"}`}>
            Cancellation{" "}
            <span className="text-[#8BC34A]">Policy</span>
          </h1>
          <p className={`mt-4 max-w-2xl text-lg ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            {t.legal.cancellationSubtitle}
          </p>
        </div>
      </section>

      {/* Cancellation Tiers */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className={`mb-2 text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
            Cancellation{" "}
            <span className="text-[#8BC34A]">{t.legal.cancellationTimeframesTitle}</span>
          </h2>
          <p className={`mb-10 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            {t.legal.cancellationTimeframesSubtitle}
          </p>
          <div className="space-y-4">
            {cancellationTiers.map((tier) => (
              <div
                key={tier.timeframe}
                className={`rounded-2xl border p-6 ${
                  tier.highlight
                    ? isDark ? "border-[#4B5320]/40 bg-[#4B5320]/5" : "border-[#4B5320]/40 bg-[#4B5320]/5"
                    : isDark ? "border-white/10 bg-[#111]" : "border-gray-200 bg-white"
                }`}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex-1">
                    <h3 className={`font-bold ${isDark ? "text-white" : "text-gray-900"}`}>{tier.timeframe}</h3>
                    <p className={`mt-2 text-sm leading-relaxed ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                      {tier.description}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-6">
                    <div className="text-right">
                      <p className="text-xs uppercase tracking-wider text-gray-500">
                        {t.legal.cancellationFee}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[#8BC34A]">
                        {tier.fee}
                      </p>
                    </div>
                    <div className="w-28 text-right">
                      <p className="text-xs uppercase tracking-wider text-gray-500">
                        {t.legal.cancellationRefund}
                      </p>
                      <p
                        className={`mt-0.5 text-sm font-semibold ${
                          tier.highlight ? "text-[#8BC34A]" : isDark ? "text-gray-300" : "text-gray-700"
                        }`}
                      >
                        {tier.refund}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* No-Show Policy */}
      <section className={`px-4 py-16 sm:px-6 lg:px-8 ${isDark ? "bg-[#111]" : "bg-white"}`}>
        <div className="mx-auto max-w-4xl">
          <h2 className={`mb-2 text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
            No-Show{" "}
            <span className="text-[#D4AF37]">{t.legal.cancellationNoShowTitle}</span>
          </h2>
          <p className={`mb-8 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            {t.legal.cancellationNoShowDesc}
          </p>
          <div className={`rounded-2xl border p-6 ${isDark ? "border-[#D4AF37]/20 bg-[#0a0a0a]" : "border-[#D4AF37]/30 bg-gray-50"}`}>
            <h3 className="font-bold text-[#D4AF37]">Important</h3>
            <ul className={`mt-3 space-y-2 text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF37]" />
                No refund is issued for no-shows under any circumstances.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF37]" />
                If you are running late, contact us immediately. We may extend
                the hold window at our discretion.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF37]" />
                Repeated no-shows may result in restrictions on future
                bookings.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Early Return */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className={`mb-2 text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
            Early{" "}
            <span className="text-[#8BC34A]">Return</span>
          </h2>
          <p className={`mb-10 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            {t.legal.cancellationEarlySubtitle}
          </p>
          <div className="grid gap-6 sm:grid-cols-3">
            {earlyReturnTiers.map((tier) => (
              <div
                key={tier.title}
                className={`rounded-2xl border p-6 ${isDark ? "border-white/10 bg-[#111]" : "border-gray-200 bg-white"}`}
              >
                <h3 className={`font-bold ${isDark ? "text-white" : "text-gray-900"}`}>{tier.title}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                  {tier.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Refund Process */}
      <section className={`px-4 py-16 sm:px-6 lg:px-8 ${isDark ? "bg-[#111]" : "bg-white"}`}>
        <div className="mx-auto max-w-4xl">
          <h2 className={`mb-2 text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
            Refund{" "}
            <span className="text-[#D4AF37]">{t.legal.cancellationRefundTitle}</span>
          </h2>
          <p className={`mb-8 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            {t.legal.cancellationRefundSubtitle}
          </p>
          <div className="space-y-4">
            {refundSteps.map((item) => (
              <div
                key={item.title}
                className={`rounded-2xl border p-6 ${isDark ? "border-white/10 bg-[#0a0a0a]" : "border-gray-200 bg-gray-50"}`}
              >
                <h3 className={`font-bold ${isDark ? "text-white" : "text-gray-900"}`}>{item.title}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Cancel */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className={`rounded-2xl border p-8 ${isDark ? "border-[#4B5320]/20 bg-[#4B5320]/5" : "border-[#4B5320]/30 bg-[#4B5320]/5"}`}>
            <h2 className={`mb-4 text-xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
              {t.legal.cancellationHowToTitle}
            </h2>
            <div className={`space-y-3 text-sm leading-relaxed ${isDark ? "text-gray-400" : "text-gray-600"}`}>
              <p>
                <strong className={isDark ? "text-gray-300" : "text-gray-700"}>Online:</strong>{" "}
                {t.legal.cancellationHowToOnline}
              </p>
              <p>
                <strong className={isDark ? "text-gray-300" : "text-gray-700"}>By Phone:</strong>{" "}
                Call us at{" "}
                <a
                  href="tel:+971501234567"
                  className="text-[#8BC34A] hover:underline"
                >
                  +971 50 123 4567
                </a>{" "}
                to speak with a reservation agent.
              </p>
              <p>
                <strong className={isDark ? "text-gray-300" : "text-gray-700"}>By Email:</strong>{" "}
                Send your cancellation request to{" "}
                <a
                  href="mailto:info@lioncarrental.com"
                  className="text-[#8BC34A] hover:underline"
                >
                  info@lioncarrental.com
                </a>{" "}
                with your booking reference number.
              </p>
              <p>
                <strong className={isDark ? "text-gray-300" : "text-gray-700"}>WhatsApp:</strong>{" "}
                Message us on WhatsApp at{" "}
                <a
                  href="https://wa.me/971501234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8BC34A] hover:underline"
                >
                  +971 50 123 4567
                </a>{" "}
                with your booking details.
              </p>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/cars"
                className="inline-flex items-center justify-center rounded-full bg-[#4B5320] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5a6328]"
              >
                {t.legal.cancellationBrowseFleet}
              </Link>
              <Link
                href="/contact"
                className={`inline-flex items-center justify-center rounded-full border px-6 py-3 text-sm font-semibold text-[#8BC34A] transition-colors ${isDark ? "border-[#4B5320]/40 hover:bg-[#4B5320]/10" : "border-[#4B5320]/40 hover:bg-[#4B5320]/10"}`}
              >
                {t.legal.cancellationContactSupport}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
