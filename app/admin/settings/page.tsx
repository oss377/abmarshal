"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Settings,
  Building2,
  CreditCard,
  Bell,
  Globe,
  Shield,
  Save,
  Loader2,
  Upload,
  Eye,
  EyeOff,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

type TabType = "company" | "booking" | "notifications" | "payment" | "seo";

interface SettingsState {
  company: {
    name: string;
    phone: string;
    email: string;
    whatsapp: string;
    address: string;
    logoPreview: string;
  };
  booking: {
    minRentalDays: number;
    cancellationPolicy: string;
    depositAmount: number;
    bookingRules: string;
  };
  notifications: {
    emailBookingConfirmation: boolean;
    emailBookingReminder: boolean;
    emailPaymentReceived: boolean;
    emailCancellation: boolean;
    emailNewReview: boolean;
    whatsappBookingUpdate: boolean;
    whatsappPaymentReminder: boolean;
    welcomeTemplate: string;
    confirmationTemplate: string;
  };
  payment: {
    provider: string;
    currency: string;
    taxRate: number;
    securityDeposit: number;
  };
  seo: {
    siteTitle: string;
    metaDescription: string;
    ogImagePreview: string;
    googleAnalyticsId: string;
  };
}

const defaultSettings: SettingsState = {
  company: {
    name: "Lion Car Rental Dubai",
    phone: "+971 50 123 4567",
    email: "info@lioncarrental.ae",
    whatsapp: "+971 50 123 4567",
    address: "Sheikh Zayed Road, Tower Plaza, Office 1204, Dubai, UAE",
    logoPreview: "",
  },
  booking: {
    minRentalDays: 1,
    cancellationPolicy:
      "Free cancellation up to 24 hours before pickup. Cancellations within 24 hours may incur a charge equal to one day's rental.",
    depositAmount: 5000,
    bookingRules:
      "Minimum age 21 years. Valid driving license required. International license accepted for tourists.",
  },
  notifications: {
    emailBookingConfirmation: true,
    emailBookingReminder: true,
    emailPaymentReceived: true,
    emailCancellation: true,
    emailNewReview: false,
    whatsappBookingUpdate: true,
    whatsappPaymentReminder: false,
    welcomeTemplate: "Welcome to Lion Car Rental Dubai! Your booking {booking_id} has been confirmed.",
    confirmationTemplate:
      "Your vehicle is ready for pickup at {location} on {date}. See you soon!",
  },
  payment: {
    provider: "stripe",
    currency: "AED",
    taxRate: 5,
    securityDeposit: 5000,
  },
  seo: {
    siteTitle: "Lion Car Rental Dubai | Premium Car Rental Services",
    metaDescription:
      "Rent luxury and premium cars in Dubai. BMW, Mercedes, Lamborghini, Porsche and more. Free delivery, competitive rates, and world-class service.",
    ogImagePreview: "",
    googleAnalyticsId: "G-XXXXXXXXXX",
  },
};

const tabs = [
  { id: "company" as TabType, label: "Company", icon: Building2 },
  { id: "booking" as TabType, label: "Booking", icon: Settings },
  { id: "notifications" as TabType, label: "Notifications", icon: Bell },
  { id: "payment" as TabType, label: "Payment", icon: CreditCard },
  { id: "seo" as TabType, label: "SEO", icon: Globe },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export default function SettingsPage() {
  const { addToast } = useToast();
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === "dark";
  const [activeTab, setActiveTab] = useState<TabType>("company");
  const [settings, setSettings] = useState<SettingsState>(defaultSettings);
  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      addToast("Settings saved successfully");
    }, 800);
  };

  const updateCompany = (field: keyof SettingsState["company"], value: string) => {
    setSettings((prev) => ({
      ...prev,
      company: { ...prev.company, [field]: value },
    }));
  };

  const updateBooking = (field: keyof SettingsState["booking"], value: string | number) => {
    setSettings((prev) => ({
      ...prev,
      booking: { ...prev.booking, [field]: value },
    }));
  };

  const updateNotifications = (field: keyof SettingsState["notifications"], value: boolean | string) => {
    setSettings((prev) => ({
      ...prev,
      notifications: { ...prev.notifications, [field]: value },
    }));
  };

  const updatePayment = (field: keyof SettingsState["payment"], value: string | number) => {
    setSettings((prev) => ({
      ...prev,
      payment: { ...prev.payment, [field]: value },
    }));
  };

  const updateSEO = (field: keyof SettingsState["seo"], value: string) => {
    setSettings((prev) => ({
      ...prev,
      seo: { ...prev.seo, [field]: value },
    }));
  };

  const Toggle = ({
    enabled,
    onToggle,
  }: {
    enabled: boolean;
    onToggle: () => void;
  }) => (
    <button
      onClick={onToggle}
      className={cn(
        "relative h-5 w-9 rounded-full transition-colors flex-shrink-0",
        enabled ? "bg-[#4B5320]" : "bg-zinc-700"
      )}
    >
      <div
        className={cn(
          "absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform",
          enabled ? "translate-x-4" : "translate-x-0.5"
        )}
      />
    </button>
  );

  const FieldLabel = ({ children }: { children: React.ReactNode }) => (
    <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-600 mb-1.5">
      {children}
    </label>
  );

  const inputClass =
    `w-full rounded-lg border px-3 py-2.5 text-sm outline-none transition-colors focus:border-[#4B5320]/60 ${isDark ? "border-[#2a2a2a] bg-[#0a0a0a] text-white placeholder-zinc-600" : "border-gray-200 bg-gray-50 text-gray-900 placeholder-gray-400"}`;

  return (
    <div className={`min-h-screen p-6 lg:p-8 ${isDark ? "bg-[#0a0a0a]" : "bg-gray-50"}`}>
      <div className="mx-auto max-w-[1600px] space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <div className="flex items-center gap-3">
              <Link
                href="/admin"
                className={`text-xs ${isDark ? "text-zinc-500 hover:text-zinc-300" : "text-gray-500 hover:text-gray-700"} transition-colors`}
              >
                Admin
              </Link>
              <span className={`text-xs ${isDark ? "text-zinc-700" : "text-gray-300"}`}>/</span>
              <h1 className={`text-2xl font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>{t.admin.settings}</h1>
            </div>
            <p className={`mt-1 text-sm ${isDark ? "text-zinc-500" : "text-gray-500"}`}>
              Configure your platform settings and preferences
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/admin"
              className={`rounded-lg border ${isDark ? "border-[#2a2a2a] bg-[#111]" : "border-gray-200 bg-white"} px-4 py-2 text-xs ${isDark ? "text-zinc-400" : "text-gray-500"} transition-colors hover:border-[#4B5320]/40 hover:text-white`}
            >
              {t.admin.backToDashboard}
            </Link>
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-2 rounded-lg bg-[#4B5320] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#5a6828] disabled:opacity-50"
            >
              {saving ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Save className="h-3.5 w-3.5" />
              )}
              Save Changes
            </button>
          </div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Tabs */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="w-full lg:w-56 flex-shrink-0"
          >
            <div className={`flex lg:flex-col gap-1 rounded-xl border p-1 overflow-x-auto ${isDark ? "border-[#2a2a2a] bg-[#111]" : "border-gray-200 bg-white"}`}>
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "flex items-center gap-2.5 rounded-lg px-4 py-2.5 text-xs font-medium transition-all whitespace-nowrap",
                      activeTab === tab.id
                        ? "bg-[#4B5320] text-white"
                        : "text-zinc-500 hover:text-zinc-300 hover:bg-[#1a1a1a]"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="flex-1 min-w-0"
          >
            {/* Company Tab */}
            {activeTab === "company" && (
              <div className={`rounded-xl border p-6 space-y-6 ${isDark ? "border-[#2a2a2a] bg-[#111]" : "border-gray-200 bg-white"}`}>
                <div>
                  <h3 className="text-sm font-semibold text-white">Company Information</h3>
                  <p className="mt-1 text-xs text-zinc-500">Basic company details and contact information</p>
                </div>
                <div className="space-y-5">
                  <div>
                    <FieldLabel>Company Name</FieldLabel>
                    <input
                      type="text"
                      value={settings.company.name}
                      onChange={(e) => updateCompany("name", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <FieldLabel>Phone Number</FieldLabel>
                      <input
                        type="text"
                        value={settings.company.phone}
                        onChange={(e) => updateCompany("phone", e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <FieldLabel>Email Address</FieldLabel>
                      <input
                        type="email"
                        value={settings.company.email}
                        onChange={(e) => updateCompany("email", e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <FieldLabel>WhatsApp Number</FieldLabel>
                      <input
                        type="text"
                        value={settings.company.whatsapp}
                        onChange={(e) => updateCompany("whatsapp", e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <FieldLabel>Address</FieldLabel>
                      <input
                        type="text"
                        value={settings.company.address}
                        onChange={(e) => updateCompany("address", e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <FieldLabel>Company Logo</FieldLabel>
                    <div className="flex items-center gap-4">
                      <div className="flex h-20 w-20 items-center justify-center rounded-xl border-2 border-dashed border-[#2a2a2a] bg-[#0a0a0a]">
                        <Upload className="h-6 w-6 text-zinc-600" />
                      </div>
                      <div>
                        <button className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-4 py-2 text-xs text-zinc-400 transition-colors hover:border-[#4B5320]/40 hover:text-white">
                          Upload Logo
                        </button>
                        <p className="mt-1 text-[10px] text-zinc-600">PNG, SVG up to 2MB. Recommended 200x200px.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Booking Tab */}
            {activeTab === "booking" && (
              <div className={`rounded-xl border p-6 space-y-6 ${isDark ? "border-[#2a2a2a] bg-[#111]" : "border-gray-200 bg-white"}`}>
                <div>
                  <h3 className="text-sm font-semibold text-white">Booking Configuration</h3>
                  <p className="mt-1 text-xs text-zinc-500">Configure rental rules and policies</p>
                </div>
                <div className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <FieldLabel>Minimum Rental Period (Days)</FieldLabel>
                      <input
                        type="number"
                        min="1"
                        value={settings.booking.minRentalDays}
                        onChange={(e) => updateBooking("minRentalDays", parseInt(e.target.value) || 1)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <FieldLabel>Security Deposit (AED)</FieldLabel>
                      <input
                        type="number"
                        min="0"
                        value={settings.booking.depositAmount}
                        onChange={(e) => updateBooking("depositAmount", parseInt(e.target.value) || 0)}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <FieldLabel>Cancellation Policy</FieldLabel>
                    <textarea
                      value={settings.booking.cancellationPolicy}
                      onChange={(e) => updateBooking("cancellationPolicy", e.target.value)}
                      rows={3}
                      className={cn(inputClass, "resize-none")}
                    />
                  </div>
                  <div>
                    <FieldLabel>Booking Rules</FieldLabel>
                    <textarea
                      value={settings.booking.bookingRules}
                      onChange={(e) => updateBooking("bookingRules", e.target.value)}
                      rows={3}
                      className={cn(inputClass, "resize-none")}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === "notifications" && (
              <div className={`rounded-xl border p-6 space-y-6 ${isDark ? "border-[#2a2a2a] bg-[#111]" : "border-gray-200 bg-white"}`}>
                <div>
                  <h3 className="text-sm font-semibold text-white">Notification Settings</h3>
                  <p className="mt-1 text-xs text-zinc-500">Manage email and WhatsApp notification preferences</p>
                </div>

                {/* Email Notifications */}
                <div className="space-y-4">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-600">Email Notifications</p>
                  {[
                    { key: "emailBookingConfirmation" as const, label: "Booking Confirmation" },
                    { key: "emailBookingReminder" as const, label: "Booking Reminder (24h before)" },
                    { key: "emailPaymentReceived" as const, label: "Payment Received" },
                    { key: "emailCancellation" as const, label: "Booking Cancellation" },
                    { key: "emailNewReview" as const, label: "New Review Submitted" },
                  ].map((n) => (
                    <div key={n.key} className="flex items-center justify-between rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-4">
                      <div>
                        <p className="text-xs font-medium text-white">{n.label}</p>
                      </div>
                      <Toggle
                        enabled={settings.notifications[n.key]}
                        onToggle={() => updateNotifications(n.key, !settings.notifications[n.key])}
                      />
                    </div>
                  ))}
                </div>

                {/* WhatsApp Notifications */}
                <div className="space-y-4">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-600">WhatsApp Integration</p>
                  {[
                    { key: "whatsappBookingUpdate" as const, label: "Booking Updates via WhatsApp" },
                    { key: "whatsappPaymentReminder" as const, label: "Payment Reminders via WhatsApp" },
                  ].map((n) => (
                    <div key={n.key} className="flex items-center justify-between rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-4">
                      <div>
                        <p className="text-xs font-medium text-white">{n.label}</p>
                      </div>
                      <Toggle
                        enabled={settings.notifications[n.key]}
                        onToggle={() => updateNotifications(n.key, !settings.notifications[n.key])}
                      />
                    </div>
                  ))}
                </div>

                {/* Templates */}
                <div className="space-y-4">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-600">Notification Templates</p>
                  <div>
                    <FieldLabel>Welcome Message</FieldLabel>
                    <textarea
                      value={settings.notifications.welcomeTemplate}
                      onChange={(e) => updateNotifications("welcomeTemplate", e.target.value)}
                      rows={2}
                      className={cn(inputClass, "resize-none")}
                    />
                    <p className="mt-1 text-[10px] text-zinc-600">Available variables: {'{booking_id}'}, {'{customer_name}'}</p>
                  </div>
                  <div>
                    <FieldLabel>Confirmation Message</FieldLabel>
                    <textarea
                      value={settings.notifications.confirmationTemplate}
                      onChange={(e) => updateNotifications("confirmationTemplate", e.target.value)}
                      rows={2}
                      className={cn(inputClass, "resize-none")}
                    />
                    <p className="mt-1 text-[10px] text-zinc-600">Available variables: {'{location}'}, {'{date}'}, {'{vehicle}'}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Payment Tab */}
            {activeTab === "payment" && (
              <div className={`rounded-xl border p-6 space-y-6 ${isDark ? "border-[#2a2a2a] bg-[#111]" : "border-gray-200 bg-white"}`}>
                <div>
                  <h3 className="text-sm font-semibold text-white">Payment Configuration</h3>
                  <p className="mt-1 text-xs text-zinc-500">Manage payment providers and currency settings</p>
                </div>
                <div className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <FieldLabel>Payment Provider</FieldLabel>
                      <select
                        value={settings.payment.provider}
                        onChange={(e) => updatePayment("provider", e.target.value)}
                        className={cn(inputClass, "appearance-none cursor-pointer")}
                      >
                        <option value="stripe">Stripe</option>
                        <option value="paypal">PayPal</option>
                        <option value="tap">Tap Payments</option>
                        <option value="network_international">Network International</option>
                        <option value="cod">Cash on Delivery</option>
                      </select>
                    </div>
                    <div>
                      <FieldLabel>Currency</FieldLabel>
                      <select
                        value={settings.payment.currency}
                        onChange={(e) => updatePayment("currency", e.target.value)}
                        className={cn(inputClass, "appearance-none cursor-pointer")}
                      >
                        <option value="AED">AED - UAE Dirham</option>
                        <option value="USD">USD - US Dollar</option>
                        <option value="EUR">EUR - Euro</option>
                        <option value="GBP">GBP - British Pound</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <FieldLabel>Tax Rate (%)</FieldLabel>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        step="0.5"
                        value={settings.payment.taxRate}
                        onChange={(e) => updatePayment("taxRate", parseFloat(e.target.value) || 0)}
                        className={inputClass}
                      />
                      <p className="mt-1 text-[10px] text-zinc-600">VAT rate applied to all bookings</p>
                    </div>
                    <div>
                      <FieldLabel>Security Deposit (AED)</FieldLabel>
                      <input
                        type="number"
                        min="0"
                        value={settings.payment.securityDeposit}
                        onChange={(e) => updatePayment("securityDeposit", parseInt(e.target.value) || 0)}
                        className={inputClass}
                      />
                      <p className="mt-1 text-[10px] text-zinc-600">Refundable deposit held during rental</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SEO Tab */}
            {activeTab === "seo" && (
              <div className={`rounded-xl border p-6 space-y-6 ${isDark ? "border-[#2a2a2a] bg-[#111]" : "border-gray-200 bg-white"}`}>
                <div>
                  <h3 className="text-sm font-semibold text-white">SEO & Analytics</h3>
                  <p className="mt-1 text-xs text-zinc-500">Search engine optimization and tracking settings</p>
                </div>
                <div className="space-y-5">
                  <div>
                    <FieldLabel>Site Title</FieldLabel>
                    <input
                      type="text"
                      value={settings.seo.siteTitle}
                      onChange={(e) => updateSEO("siteTitle", e.target.value)}
                      className={inputClass}
                    />
                    <p className="mt-1 text-[10px] text-zinc-600">Recommended: 50-60 characters</p>
                  </div>
                  <div>
                    <FieldLabel>Meta Description</FieldLabel>
                    <textarea
                      value={settings.seo.metaDescription}
                      onChange={(e) => updateSEO("metaDescription", e.target.value)}
                      rows={3}
                      className={cn(inputClass, "resize-none")}
                    />
                    <p className="mt-1 text-[10px] text-zinc-600">Recommended: 150-160 characters. Currently {settings.seo.metaDescription.length} characters.</p>
                  </div>
                  <div>
                    <FieldLabel>Open Graph Image</FieldLabel>
                    <div className="flex items-center gap-4">
                      <div className="flex h-24 w-40 items-center justify-center rounded-xl border-2 border-dashed border-[#2a2a2a] bg-[#0a0a0a]">
                        <Upload className="h-6 w-6 text-zinc-600" />
                      </div>
                      <div>
                        <button className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-4 py-2 text-xs text-zinc-400 transition-colors hover:border-[#4B5320]/40 hover:text-white">
                          Upload Image
                        </button>
                        <p className="mt-1 text-[10px] text-zinc-600">PNG or JPG. Recommended: 1200x630px.</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <FieldLabel>Google Analytics ID</FieldLabel>
                    <input
                      type="text"
                      value={settings.seo.googleAnalyticsId}
                      onChange={(e) => updateSEO("googleAnalyticsId", e.target.value)}
                      placeholder="G-XXXXXXXXXX"
                      className={inputClass}
                    />
                    <p className="mt-1 text-[10px] text-zinc-600">Found in Google Analytics admin settings</p>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
