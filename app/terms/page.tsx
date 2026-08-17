"use client";

import Link from "next/link";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

const sections = [
  {
    id: "general",
    title: "1. General Terms",
    content: [
      "These Terms & Conditions constitute a legally binding agreement between Lion Car Rental (the Company) and the individual or entity (the Renter) renting a vehicle from the Company.",
      "By signing a rental agreement or collecting a vehicle, the Renter confirms that they have read, understood, and agreed to these terms in their entirety.",
      "The Company reserves the right to amend these terms at any time. The version in effect at the time of rental shall apply to that rental agreement.",
      "All rentals are subject to UAE federal and local laws, including traffic regulations issued by Dubai Police and the Roads and Transport Authority (RTA).",
      "The Renter must be at least 21 years of age and hold a valid driving license accepted in the UAE. For luxury and supercar categories, the minimum age is 25 years.",
    ],
  },
  {
    id: "rental-agreement",
    title: "2. Rental Agreement",
    content: [
      "A rental agreement becomes effective once the Renter has provided all required documentation, signed the agreement, and received the vehicle.",
      "The rental period begins at the date and time specified in the agreement and ends upon return of the vehicle to the designated location, unless extended or terminated earlier in accordance with these terms.",
      "The Renter may request an extension of the rental period by contacting the Company at least 24 hours before the scheduled return. Extensions are subject to vehicle availability and additional charges.",
      "One-way rentals between the Company's branches are permitted and may incur an additional fee as specified in the rental agreement.",
      "The Company reserves the right to repossess the vehicle without prior notice if the Renter breaches any material term of the agreement, uses the vehicle in an unlawful manner, or fails to make timely payments.",
    ],
  },
  {
    id: "insurance",
    title: "3. Insurance Coverage",
    content: [
      "All rental vehicles are covered by a standard comprehensive insurance policy that includes third-party liability and collision damage waiver (CDW), subject to the applicable excess amount specified in the rental agreement.",
      "The standard insurance excess for economy and sedan vehicles is AED 3,000. For SUVs and luxury vehicles, the excess ranges from AED 5,000 to AED 10,000. For supercars, the excess is AED 15,000 or higher as stated in the agreement.",
      "The Renter may reduce or waive the insurance excess by purchasing an excess reduction or zero-excess coverage package at the time of booking.",
      "Insurance coverage is void if the vehicle is driven by an unauthorized driver, under the influence of alcohol or drugs, used for racing or off-road driving (unless expressly permitted), or operated in violation of UAE traffic laws.",
      "In the event of an accident, the Renter must immediately notify the Company, file a police report, and provide all relevant documentation. Failure to do so may render the insurance coverage void and hold the Renter fully liable for all damages.",
      "The insurance does not cover damage to tyres, windshield, roof, undercarriage, or interior unless a specific coverage add-on has been purchased.",
    ],
  },
  {
    id: "traffic-violations",
    title: "4. Traffic Violations & Fines",
    content: [
      "The Renter is solely responsible for all traffic violations, fines, tolls (Salik), and penalties incurred during the rental period.",
      "The Company may charge an administrative fee of AED 50 per violation to process traffic fines on behalf of the Renter, in addition to the actual fine amount.",
      "Parking fines, speed camera violations, and Salik toll charges will be charged to the Renter's credit card on file, along with notification of each charge.",
      "If the Renter accumulates fines exceeding AED 1,000, the Company reserves the right to charge the full amount to the Renter's credit card without prior notice.",
      "Recurring or serious violations may result in early termination of the rental agreement without refund of the remaining rental period.",
    ],
  },
  {
    id: "cancellation",
    title: "5. Cancellation & Refund",
    content: [
      "Cancellations made more than 48 hours before the scheduled pickup time are eligible for a full refund of any advance payment.",
      "Cancellations made between 24 and 48 hours before pickup are subject to a cancellation fee equivalent to one day's rental.",
      "Cancellations made less than 24 hours before pickup or no-shows are subject to a cancellation fee equivalent to two days' rental.",
      "Refunds, where applicable, will be processed within 7 to 14 business days to the original payment method.",
      "The Company reserves the right to cancel a reservation due to vehicle unavailability, in which case a full refund will be issued and a comparable replacement vehicle will be offered where possible.",
    ],
  },
  {
    id: "liability",
    title: "6. Liability & Responsibilities",
    content: [
      "The Renter is fully responsible for the vehicle during the rental period and must take reasonable steps to prevent theft, damage, or misuse.",
      "The Renter must not allow any unauthorized person to drive the vehicle. Only individuals listed on the rental agreement as authorized drivers may operate the vehicle.",
      "The vehicle must be returned in the same condition as at the time of collection, subject to normal wear and tear. The Renter will be charged for any damage, excessive soiling, or missing accessories.",
      "The Renter is liable for loss of use charges if the vehicle requires repair following damage caused during the rental period. Loss of use is calculated at the daily rental rate for the estimated repair period.",
      "The Company shall not be liable for any loss or damage to personal belongings left in the vehicle.",
      "The Company shall not be liable for any indirect, consequential, or incidental damages arising from the use or inability to use the rented vehicle.",
    ],
  },
];

export default function TermsPage() {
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
            <span className={isDark ? "text-gray-300" : "text-gray-700"}>{t.legal.termsTitle}</span>
          </nav>
          <h1 className={`text-4xl font-bold tracking-tight sm:text-5xl ${isDark ? "text-white" : "text-gray-900"}`}>
            Terms &{" "}
            <span className="text-[#8BC34A]">Conditions</span>
          </h1>
          <p className={`mt-4 max-w-2xl text-lg ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            {t.legal.termsSubtitle}
          </p>
          <p className="mt-2 text-sm text-gray-500">
            {t.legal.termsLastUpdated}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <p className={`mb-12 leading-relaxed ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            {t.legal.termsIntro}
          </p>

          <div className="space-y-10">
            {sections.map((section) => (
              <div
                key={section.id}
                id={section.id}
                className="scroll-mt-24"
              >
                <h2 className={`mb-4 text-xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
                  {section.title}
                </h2>
                <div className={`space-y-3 rounded-2xl border p-6 ${isDark ? "border-white/10 bg-[#111]" : "border-gray-200 bg-white"}`}>
                  {section.content.map((paragraph, i) => (
                    <p
                      key={i}
                      className={`text-sm leading-relaxed ${isDark ? "text-gray-400" : "text-gray-600"}`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className={`mt-12 rounded-2xl border p-6 ${isDark ? "border-[#4B5320]/20 bg-[#4B5320]/5" : "border-[#4B5320]/30 bg-[#4B5320]/5"}`}>
            <p className={`text-sm leading-relaxed ${isDark ? "text-gray-400" : "text-gray-600"}`}>
              {t.legal.termsContact}{" "}
              <a
                href="mailto:info@lioncarrental.com"
                className="text-[#8BC34A] hover:underline"
              >
                info@lioncarrental.com
              </a>{" "}
              or call{" "}
              <a
                href="tel:+971501234567"
                className="text-[#8BC34A] hover:underline"
              >
                +971 50 123 4567
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
