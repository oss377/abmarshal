import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { I18nProvider } from "@/components/i18n-provider";
import { AuthProvider } from "@/components/auth-provider";
import { ToastProvider } from "@/components/ui/toast";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Lion Car Rental | Premium Car Rental in Dubai",
    template: "%s | Lion Car Rental",
  },
  description:
    "Premium car rental service in Dubai. Luxury vehicles, transparent pricing, flexible rentals, and exceptional service across Dubai.",
  keywords: [
    "car rental Dubai",
    "luxury car rental Dubai",
    "rent a car Dubai",
    "sports car rental Dubai",
    "supercar rental Dubai",
    "SUV rental Dubai",
    "monthly car rental Dubai",
    "location voiture Dubai",
    "تأجير سيارات دبي",
  ],
  openGraph: {
    title: "Lion Car Rental | Premium Car Rental in Dubai",
    description:
      "Premium car rental service in Dubai. Luxury vehicles, transparent pricing, and exceptional service.",
    url: "https://lioncarrental.com",
    siteName: "Lion Car Rental",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lion Car Rental | Premium Car Rental in Dubai",
    description:
      "Premium car rental service in Dubai. Luxury vehicles, transparent pricing, and exceptional service.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/lion-logo.png" />
        <link rel="apple-touch-icon" href="/lion-logo.png" />
        <link rel="alternate" hrefLang="en" href="https://lioncarrental.com" />
        <link rel="alternate" hrefLang="ar" href="https://lioncarrental.com/ar" />
        <link rel="alternate" hrefLang="fr" href="https://lioncarrental.com/fr" />
        <link rel="alternate" hrefLang="x-default" href="https://lioncarrental.com" />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <I18nProvider>
            <AuthProvider>
              <ToastProvider>
                <Navigation />
                <main className="flex-1">{children}</main>
                <Footer />
              </ToastProvider>
            </AuthProvider>
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
