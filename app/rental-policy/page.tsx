"use client";

import Link from "next/link";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

const requirements = [
  {
    title: "Minimum Age",
    items: [
      "Economy & Sedan: 21 years old",
      "SUV & Luxury: 23 years old",
      "Sports & Supercar: 25 years old",
      "Young driver surcharge (21–25) may apply for eligible categories",
    ],
  },
  {
    title: "Driving License",
    items: [
      "UAE residents must hold a valid UAE driving license",
      "Tourists must present a valid International Driving Permit (IDP) along with their home country license",
      "IDPs are accepted from countries with reciprocal agreements with the UAE",
      "Licenses from the following countries are accepted directly: USA, UK, Canada, Australia, Germany, France, and select others",
    ],
  },
  {
    title: "Identification",
    items: [
      "Tourists: Valid passport with entry stamp or visa copy",
      "UAE Residents: Valid Emirates ID",
      "All renters: A valid credit card in the primary driver's name",
      "A refundable security deposit is pre-authorized on your credit card at pickup",
    ],
  },
  {
    title: "Payment & Deposit",
    items: [
      "We accept Visa, MasterCard, and American Express",
      "A security deposit ranging from AED 2,000 to AED 10,000 (depending on vehicle category) is required at pickup",
      "The deposit is fully refundable upon satisfactory return of the vehicle",
      "Cash deposits are accepted at our discretion with prior arrangement",
    ],
  },
];

const insuranceOptions = [
  {
    name: "Standard Coverage",
    description:
      "Included with every rental. Covers third-party liability and collision damage with an applicable excess.",
    excess: "AED 3,000 – AED 15,000",
    features: [
      "Third-party liability",
      "Collision damage waiver",
      "Theft protection",
    ],
  },
  {
    name: "Reduced Excess",
    description:
      "Lower your out-of-pocket costs in the event of damage or an accident.",
    excess: "AED 1,000 – AED 5,000",
    features: [
      "Reduced excess amount",
      "Roadside assistance",
      "Windshield & tyre coverage",
    ],
  },
  {
    name: "Zero Excess",
    description:
      "Drive with complete peace of mind — zero out-of-pocket costs for covered damage.",
    excess: "AED 0",
    features: [
      "Zero excess liability",
      "Full damage coverage",
      "Windshield, tyres & interior",
      "Premium roadside assistance",
    ],
  },
];

const fuelPolicies = [
  {
    title: "Full-to-Full Policy",
    description:
      "All vehicles are provided with a full tank of fuel. You must return the vehicle with a full tank. If the tank is not full upon return, a refueling charge of AED 1.50 per litre above pump price will apply.",
  },
  {
    title: "Pre-Purchase Fuel Option",
    description:
      "You may pre-purchase a full tank of fuel at the time of pickup at a competitive rate. This option allows you to return the vehicle at any fuel level without additional charges.",
  },
  {
    title: "Fuel Type",
    description:
      "The required fuel type is indicated on the vehicle's fuel cap and dashboard. Using the incorrect fuel type will result in significant damage charges and potential legal penalties.",
  },
];

const mileagePolicies = [
  {
    title: "Daily Rentals (1–6 Days)",
    description: "Unlimited mileage — drive as much as you want across Dubai and the UAE.",
  },
  {
    title: "Weekly Rentals (7–27 Days)",
    description: "300 km per day included. Overage is charged at AED 0.50 per km.",
  },
  {
    title: "Monthly Rentals (28+ Days)",
    description: "250 km per day included. Overage is charged at AED 0.40 per km.",
  },
];

export default function RentalPolicyPage() {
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
            <span className={isDark ? "text-gray-300" : "text-gray-700"}>{t.legal.rentalTitle}</span>
          </nav>
          <h1 className={`text-4xl font-bold tracking-tight sm:text-5xl ${isDark ? "text-white" : "text-gray-900"}`}>
            Rental{" "}
            <span className="text-[#8BC34A]">Policy</span>
          </h1>
          <p className={`mt-4 max-w-2xl text-lg ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            {t.legal.rentalSubtitle}
          </p>
        </div>
      </section>

      {/* Requirements */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className={`mb-2 text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
            Rental{" "}
            <span className="text-[#8BC34A]">{t.legal.rentalRequirementsTitle}</span>
          </h2>
          <p className={`mb-10 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            {t.legal.rentalRequirementsIntro}
          </p>
          <div className="grid gap-6 sm:grid-cols-2">
            {requirements.map((req) => (
              <div
                key={req.title}
                className={`rounded-2xl border p-6 ${isDark ? "border-white/10 bg-[#111]" : "border-gray-200 bg-white"}`}
              >
                <h3 className="mb-4 text-lg font-bold text-[#8BC34A]">
                  {req.title}
                </h3>
                <ul className="space-y-2.5">
                  {req.items.map((item, i) => (
                    <li
                      key={i}
                      className={`flex items-start gap-3 text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4B5320]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insurance Options */}
      <section className={`px-4 py-16 sm:px-6 lg:px-8 ${isDark ? "bg-[#111]" : "bg-white"}`}>
        <div className="mx-auto max-w-4xl">
          <h2 className={`mb-2 text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
            Insurance{" "}
            <span className="text-[#D4AF37]">Options</span>
          </h2>
          <p className={`mb-10 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            {t.legal.rentalInsuranceSubtitle}
          </p>
          <div className="grid gap-6 sm:grid-cols-3">
            {insuranceOptions.map((option, i) => (
              <div
                key={option.name}
                className={`rounded-2xl border p-6 ${
                  i === 2
                    ? isDark ? "border-[#4B5320]/40 bg-[#4B5320]/5" : "border-[#4B5320]/40 bg-[#4B5320]/5"
                    : isDark ? "border-white/10 bg-[#0a0a0a]" : "border-gray-200 bg-gray-50"
                }`}
              >
                {i === 2 && (
                  <span className="mb-3 inline-block rounded-full bg-[#4B5320] px-3 py-1 text-xs font-semibold text-white">
                    Recommended
                  </span>
                )}
                <h3 className={`text-lg font-bold ${isDark ? "text-white" : "text-gray-900"}`}>{option.name}</h3>
                <p className={`mt-2 text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                  {option.description}
                </p>
                <div className={`mt-4 rounded-lg px-4 py-3 ${isDark ? "bg-[#111]" : "bg-gray-100"}`}>
                  <span className="text-xs uppercase tracking-wider text-gray-500">
                    Excess
                  </span>
                  <p className="mt-1 text-lg font-bold text-[#8BC34A]">
                    {option.excess}
                  </p>
                </div>
                <ul className="mt-4 space-y-2">
                  {option.features.map((feature, fi) => (
                    <li
                      key={fi}
                      className={`flex items-center gap-2 text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}
                    >
                      <svg
                        className="h-4 w-4 shrink-0 text-[#8BC34A]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mileage Policy */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className={`mb-2 text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
            Mileage{" "}
            <span className="text-[#8BC34A]">{t.legal.rentalTitle}</span>
          </h2>
          <p className={`mb-10 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            {t.legal.rentalMileageSubtitle}
          </p>
          <div className="space-y-4">
            {mileagePolicies.map((policy) => (
              <div
                key={policy.title}
                className={`flex flex-col gap-4 rounded-2xl border p-6 sm:flex-row sm:items-center sm:justify-between ${isDark ? "border-white/10 bg-[#111]" : "border-gray-200 bg-white"}`}
              >
                <div>
                  <h3 className={`font-bold ${isDark ? "text-white" : "text-gray-900"}`}>{policy.title}</h3>
                  <p className={`mt-1 text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                    {policy.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fuel Policy */}
      <section className={`px-4 py-16 sm:px-6 lg:px-8 ${isDark ? "bg-[#111]" : "bg-white"}`}>
        <div className="mx-auto max-w-4xl">
          <h2 className={`mb-2 text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
            Fuel{" "}
            <span className="text-[#D4AF37]">{t.legal.rentalTitle}</span>
          </h2>
          <p className={`mb-10 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            {t.legal.rentalFuelSubtitle}
          </p>
          <div className="space-y-4">
            {fuelPolicies.map((policy) => (
              <div
                key={policy.title}
                className={`rounded-2xl border p-6 ${isDark ? "border-white/10 bg-[#0a0a0a]" : "border-gray-200 bg-gray-50"}`}
              >
                <h3 className="text-lg font-bold text-[#8BC34A]">
                  {policy.title}
                </h3>
                <p className={`mt-2 text-sm leading-relaxed ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                  {policy.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Notes */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className={`rounded-2xl border p-8 ${isDark ? "border-white/10 bg-[#111]" : "border-gray-200 bg-white"}`}>
            <h2 className={`mb-4 text-xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
              {t.legal.rentalAdditionalNotes}
            </h2>
            <div className={`space-y-3 text-sm leading-relaxed ${isDark ? "text-gray-400" : "text-gray-600"}`}>
              <p>
                <strong className={isDark ? "text-gray-300" : "text-gray-700"}>Security Deposit:</strong>{" "}
                A refundable security deposit is pre-authorized on your credit
                card at the time of vehicle pickup. The amount varies by vehicle
                category and is fully released upon satisfactory return of the
                vehicle.
              </p>
              <p>
                <strong className={isDark ? "text-gray-300" : "text-gray-700"}>Geographic Use:</strong>{" "}
                Vehicles may be driven within the UAE. Cross-border travel
                (e.g., to Oman) requires prior written approval and may incur
                additional insurance charges.
              </p>
              <p>
                <strong className={isDark ? "text-gray-300" : "text-gray-700"}>Off-Road Use:</strong>{" "}
                Off-road driving is strictly prohibited for all vehicles unless
                a dedicated off-road vehicle has been specifically rented for
                that purpose with the appropriate coverage.
              </p>
              <p>
                <strong className={isDark ? "text-gray-300" : "text-gray-700"}>Smoking Policy:</strong>{" "}
                All our vehicles are non-smoking. A cleaning fee of AED 500
                will be charged if evidence of smoking is found upon return.
              </p>
              <p>
                <strong className={isDark ? "text-gray-300" : "text-gray-700"}>Late Returns:</strong>{" "}
                Vehicles returned more than 2 hours past the scheduled time
                will incur an additional full-day rental charge. Please
                contact us if you anticipate a late return.
              </p>
            </div>
          </div>
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              {t.legal.rentalQuestions}{" "}
              <Link
                href="/contact"
                className="text-[#8BC34A] hover:underline"
              >
                {t.legal.rentalContactTeam}
              </Link>{" "}
              for clarification.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
