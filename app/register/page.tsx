"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Mail, Lock, User, Phone, Globe, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

interface Form {
  name: string;
  email: string;
  phone: string;
  country: string;
  password: string;
  confirmPassword: string;
  agreeTerms: boolean;
}

function getPasswordStrength(pw: string, t: ReturnType<typeof useI18n>["t"]): { label: string; color: string; width: string } {
  if (pw.length === 0) return { label: "", color: "bg-gray-700", width: "w-0" };
  let score = 0;
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  if (score <= 1) return { label: t.auth.weak, color: "bg-red-500", width: "w-1/5" };
  if (score <= 2) return { label: t.auth.fair, color: "bg-orange-500", width: "w-2/5" };
  if (score <= 3) return { label: t.auth.good, color: "bg-yellow-500", width: "w-3/5" };
  if (score <= 4) return { label: t.auth.strong, color: "bg-lion", width: "w-4/5" };
  return { label: t.auth.strong, color: "bg-green-500", width: "w-full" };
}

export default function RegisterPage() {
  const router = useRouter();
  const { addToast } = useToast();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { t } = useI18n();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [form, setForm] = useState<Form>({
    name: "",
    email: "",
    phone: "",
    country: "United Arab Emirates",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});

  const strength = getPasswordStrength(form.password, t);

  function validate() {
    const errs: Partial<Record<keyof Form, string>> = {};
    if (!form.name.trim()) errs.name = t.auth.fullNameRequired;
    if (!form.email) errs.email = t.auth.emailRequired;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = t.auth.invalidEmail;
    if (!form.phone) errs.phone = t.auth.phoneRequired;
    else if (!/^\+?[\d\s\-()]{7,15}$/.test(form.phone)) errs.phone = t.auth.enterValidPhone;
    if (!form.password) errs.password = t.auth.passwordRequired;
    else if (form.password.length < 8) errs.password = t.auth.passwordMin8;
    if (form.password !== form.confirmPassword) errs.confirmPassword = t.auth.passwordsNoMatch;
    if (!form.agreeTerms) errs.agreeTerms = t.auth.mustAgree;
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function update<K extends keyof Form>(key: K, value: Form[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 1500));
      addToast(t.auth.accountCreated, "success");
      setTimeout(() => router.push("/login"), 800);
    } catch {
      addToast(t.auth.somethingWrong, "error");
    } finally {
      setLoading(false);
    }
  }

  const inputClass = (hasError?: boolean) =>
    cn(
      "w-full pl-11 pr-4 py-3 rounded-lg text-sm transition-colors",
      isDark ? "bg-[#1a1a1a] text-white placeholder-gray-500" : "bg-gray-100 text-gray-900 placeholder-gray-400",
      "border",
      hasError ? "border-red-500" : cn(isDark ? "border-[#2a2a2a]" : "border-gray-200", "focus:border-lion")
    );

  return (
    <div className={cn("min-h-screen flex items-center justify-center px-4 py-12", isDark ? "bg-[#0a0a0a]" : "bg-[#f8f9fa]")}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-lion/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      </div>

      <div
        className={cn(
          "relative w-full max-w-md backdrop-blur-xl rounded-2xl p-8 sm:p-10 shadow-2xl shadow-black/40",
          isDark ? "bg-[#111111]/80 border border-[#2a2a2a]" : "bg-white/80 border border-gray-200"
        )}
      >
        <div className="text-center mb-8">
          <img src="/lion-logo.png" alt="Lion Car Rental" className="w-16 h-16 rounded-2xl object-cover mx-auto" />
          <h1 className={cn("mt-4 text-2xl font-bold", isDark ? "text-white" : "text-gray-900")}>{t.auth.createAccount}</h1>
          <p className={cn("mt-1 text-sm", isDark ? "text-gray-400" : "text-gray-500")}>{t.auth.joinSubtitle}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className={cn("block text-sm font-medium mb-1.5", isDark ? "text-gray-300" : "text-gray-600")}>{t.auth.fullName}</label>
            <div className="relative">
              <User className={cn("absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5", isDark ? "text-gray-500" : "text-gray-400")} />
              <input
                type="text"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="John Doe"
                className={inputClass(!!errors.name)}
              />
            </div>
            {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
          </div>

          <div>
            <label className={cn("block text-sm font-medium mb-1.5", isDark ? "text-gray-300" : "text-gray-600")}>{t.auth.email}</label>
            <div className="relative">
              <Mail className={cn("absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5", isDark ? "text-gray-500" : "text-gray-400")} />
              <input
                type="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder="you@example.com"
                className={inputClass(!!errors.email)}
              />
            </div>
            {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
          </div>

          <div>
            <label className={cn("block text-sm font-medium mb-1.5", isDark ? "text-gray-300" : "text-gray-600")}>{t.auth.phone}</label>
            <div className="relative">
              <Phone className={cn("absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5", isDark ? "text-gray-500" : "text-gray-400")} />
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                placeholder="+971 50 123 4567"
                className={inputClass(!!errors.phone)}
              />
            </div>
            {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone}</p>}
          </div>

          <div>
            <label className={cn("block text-sm font-medium mb-1.5", isDark ? "text-gray-300" : "text-gray-600")}>{t.auth.country}</label>
            <div className="relative">
              <Globe className={cn("absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5", isDark ? "text-gray-500" : "text-gray-400")} />
              <input
                type="text"
                value={form.country}
                onChange={(e) => update("country", e.target.value)}
                className={inputClass()}
              />
            </div>
          </div>

          <div>
            <label className={cn("block text-sm font-medium mb-1.5", isDark ? "text-gray-300" : "text-gray-600")}>{t.auth.password}</label>
            <div className="relative">
              <Lock className={cn("absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5", isDark ? "text-gray-500" : "text-gray-400")} />
              <input
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={(e) => update("password", e.target.value)}
                placeholder={t.auth.minChars}
                className={cn(
                  inputClass(!!errors.password),
                  "pr-11"
                )}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className={cn("absolute right-3 top-1/2 -translate-y-1/2 transition-colors", isDark ? "text-gray-500 hover:text-gray-300" : "text-gray-400 hover:text-gray-600")}
              >
                {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
              </button>
            </div>
            {errors.password && <p className="mt-1 text-xs text-red-400">{errors.password}</p>}

            {form.password.length > 0 && (
              <div className="mt-2">
                <div className={cn("h-1.5 w-full rounded-full overflow-hidden", isDark ? "bg-gray-700" : "bg-gray-200")}>
                  <div className={cn("h-full rounded-full transition-all duration-300", strength.color, strength.width)} />
                </div>
                <p className={cn("text-xs mt-1", isDark ? "text-gray-500" : "text-gray-400")}>{t.auth.strength}: {strength.label}</p>
              </div>
            )}
          </div>

          <div>
            <label className={cn("block text-sm font-medium mb-1.5", isDark ? "text-gray-300" : "text-gray-600")}>{t.auth.confirmPassword}</label>
            <div className="relative">
              <Lock className={cn("absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5", isDark ? "text-gray-500" : "text-gray-400")} />
              <input
                type={showConfirm ? "text" : "password"}
                value={form.confirmPassword}
                onChange={(e) => update("confirmPassword", e.target.value)}
                placeholder={t.auth.confirmPasswordPlaceholder}
                className={cn(
                  inputClass(!!errors.confirmPassword),
                  "pr-11"
                )}
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className={cn("absolute right-3 top-1/2 -translate-y-1/2 transition-colors", isDark ? "text-gray-500 hover:text-gray-300" : "text-gray-400 hover:text-gray-600")}
              >
                {showConfirm ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
              </button>
            </div>
            {errors.confirmPassword && <p className="mt-1 text-xs text-red-400">{errors.confirmPassword}</p>}
          </div>

          <div className="pt-1">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.agreeTerms}
                onChange={(e) => update("agreeTerms", e.target.checked)}
                className={cn("mt-0.5 w-4 h-4 rounded text-lion focus:ring-lion", isDark ? "border-[#2a2a2a] bg-[#1a1a1a]" : "border-gray-200 bg-gray-100")}
              />
              <span className={cn("text-sm", isDark ? "text-gray-400" : "text-gray-500")}>
                {t.auth.agreeTerms}{" "}
                <Link href="/terms" className="text-gold hover:text-gold-light transition-colors">
                  {t.auth.termsAndConditions}
                </Link>
              </span>
            </label>
            {errors.agreeTerms && <p className="mt-1 text-xs text-red-400">{errors.agreeTerms}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className={cn(
              "w-full py-3 rounded-lg font-semibold text-sm text-white",
              "bg-lion hover:bg-lion-light active:bg-lion-dark",
              "transition-all duration-200",
              "disabled:opacity-50 disabled:cursor-not-allowed",
              "flex items-center justify-center gap-2"
            )}
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                {t.auth.creating}
              </>
            ) : (
              t.auth.createAccountBtn
            )}
          </button>
        </form>

        <p className={cn("mt-6 text-center text-sm", isDark ? "text-gray-400" : "text-gray-500")}>
          {t.auth.hasAccount}{" "}
          <Link href="/login" className="text-gold hover:text-gold-light font-medium transition-colors">
            {t.auth.signInLink}
          </Link>
        </p>
      </div>
    </div>
  );
}
