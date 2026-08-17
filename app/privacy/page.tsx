"use client";

import Link from "next/link";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

const sections = [
  {
    id: "collection",
    title: "1. Information We Collect",
    content: [
      "We collect personal information that you voluntarily provide when making a reservation, contacting us, or using our services. This may include your full name, email address, phone number, physical address, date of birth, and passport or Emirates ID details.",
      "We collect payment information including credit card numbers and billing addresses to process rental payments and security deposits.",
      "When you rent a vehicle, we may collect a copy of your driving license (both local and international), visa or entry stamp details for tourists, and a secondary form of identification.",
      "We automatically collect certain information when you visit our website, including your IP address, browser type, device information, pages visited, and the duration of your visit. This information is gathered through cookies and similar technologies.",
      "We may collect GPS and telematics data from the rented vehicle for the purposes of fleet management, theft recovery, and ensuring compliance with the terms of the rental agreement.",
    ],
  },
  {
    id: "use",
    title: "2. How We Use Your Information",
    content: [
      "To process and confirm your vehicle reservation, including verifying your identity and driving eligibility.",
      "To communicate with you regarding your booking, rental agreement, and any changes, updates, or issues related to your rental.",
      "To process payments, security deposits, fines, and any additional charges incurred during the rental period.",
      "To comply with legal and regulatory requirements imposed by UAE authorities, including reporting obligations to the RTA and Dubai Police.",
      "To improve our website, services, and customer experience through analytics and feedback analysis.",
      "To send you marketing communications about special offers, promotions, and new services. You may opt out of these communications at any time by clicking the unsubscribe link in our emails or contacting us directly.",
      "To detect, prevent, and address fraud, security breaches, and other potentially harmful activities.",
    ],
  },
  {
    id: "sharing",
    title: "3. Data Sharing & Disclosure",
    content: [
      "We may share your personal information with our trusted service providers who assist in operating our business, including payment processors, insurance providers, IT support companies, and marketing platforms. These providers are contractually obligated to keep your information confidential and use it only for the purposes we specify.",
      "We may disclose your information to UAE government authorities, law enforcement agencies, or regulatory bodies when required by law, court order, or to protect our legal rights.",
      "In the event of a merger, acquisition, or sale of assets, your personal information may be transferred to the acquiring entity, subject to the same privacy protections outlined in this policy.",
      "We do not sell your personal information to third parties for their own marketing purposes.",
      "We may share anonymized and aggregated data that cannot be used to identify you personally for research, analytics, or business improvement purposes.",
    ],
  },
  {
    id: "security",
    title: "4. Data Security",
    content: [
      "We implement industry-standard security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include encryption of data in transit (SSL/TLS), secure storage systems, and strict access controls.",
      "All payment transactions are processed through PCI DSS-compliant payment gateways. We do not store your full credit card details on our servers.",
      "Physical documents containing your personal information are stored in secure facilities with restricted access.",
      "Despite our best efforts, no method of electronic transmission or storage is completely secure. While we strive to protect your data, we cannot guarantee absolute security.",
      "In the unlikely event of a data breach that affects your personal information, we will notify you and the relevant UAE authorities within 72 hours, as required by applicable data protection regulations.",
    ],
  },
  {
    id: "cookies",
    title: "5. Cookies & Tracking Technologies",
    content: [
      "Our website uses cookies and similar tracking technologies to enhance your browsing experience, analyze website traffic, and understand user behavior. Cookies are small data files stored on your device when you visit our website.",
      "We use essential cookies required for the website to function properly, including session management and security features. These cookies cannot be disabled.",
      "We use analytics cookies (such as Google Analytics) to understand how visitors interact with our website, which helps us improve our content and user experience.",
      "We use marketing cookies to deliver relevant advertisements and measure the effectiveness of our marketing campaigns.",
      "You can manage your cookie preferences through your browser settings. Disabling certain cookies may affect the functionality of our website.",
      "We do not use cookies to collect personally identifiable information without your explicit consent.",
    ],
  },
  {
    id: "retention",
    title: "6. Data Retention",
    content: [
      "We retain your personal information for as long as necessary to fulfill the purposes outlined in this policy, unless a longer retention period is required or permitted by law.",
      "Rental records and associated personal data are retained for a minimum of five (5) years from the date of the rental, in compliance with UAE commercial and tax regulations.",
      "Payment and financial records are retained for seven (7) years as required by UAE tax and accounting standards.",
      "Marketing preferences and communication records are retained until you withdraw your consent or request deletion.",
      "When your data is no longer needed, it is securely deleted or anonymized in a manner that prevents re-identification.",
    ],
  },
  {
    id: "rights",
    title: "7. Your Rights",
    content: [
      "You have the right to request access to the personal information we hold about you. We will provide this information within 30 days of your request.",
      "You may request correction of any inaccurate or incomplete personal information we hold about you.",
      "You may request deletion of your personal information, subject to our legal retention obligations and any pending rental agreements or disputes.",
      "You may opt out of receiving marketing communications from us at any time by using the unsubscribe link in our emails or by contacting our privacy team directly.",
      "To exercise any of these rights, please contact us at privacy@lioncarrental.com. We may need to verify your identity before processing your request.",
    ],
  },
  {
    id: "contact",
    title: "8. Contact Us",
    content: [
      "If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us at:",
      "Lion Car Rental — Privacy Team",
      "Email: privacy@lioncarrental.com",
      "Phone: +971 50 123 4567",
      "Address: Sheikh Zayed Road, Dubai, United Arab Emirates",
      "We aim to respond to all privacy-related inquiries within 5 business days.",
    ],
  },
];

export default function PrivacyPage() {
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
            <span className={isDark ? "text-gray-300" : "text-gray-700"}>{t.legal.privacyTitle}</span>
          </nav>
          <h1 className={`text-4xl font-bold tracking-tight sm:text-5xl ${isDark ? "text-white" : "text-gray-900"}`}>
            Privacy{" "}
            <span className="text-[#8BC34A]">Policy</span>
          </h1>
          <p className={`mt-4 max-w-2xl text-lg ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            {t.legal.privacySubtitle}
          </p>
          <p className="mt-2 text-sm text-gray-500">
            {t.legal.privacyLastUpdated}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <p className={`mb-12 leading-relaxed ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            {t.legal.privacyIntro}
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
              {t.legal.privacyUpdateNotice}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
