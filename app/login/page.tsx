"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Mail, Lock, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";
import { useAuth } from "@/components/auth-provider";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";
  const { addToast } = useToast();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { t } = useI18n();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>({});

  function validate() {
    const errs: typeof errors = {};
    if (!form.email) {
      errs.email = t.auth.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = t.auth.invalidEmail;
    }
    if (!form.password) {
      errs.password = t.auth.passwordRequired;
    } else if (form.password.length < 6) {
      errs.password = t.auth.wrongPassword;
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setErrors({});
    try {
      const result = await login(form.email, form.password);
      if (result.error) {
        setErrors({ general: result.error });
        setLoading(false);
        return;
      }
      addToast(t.auth.accountCreated, "success");
      setTimeout(() => router.push(redirect), 400);
    } catch {
      setErrors({ general: t.auth.somethingWrong });
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {errors.general && (
        <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
          {errors.general}
        </div>
      )}
      <div>
        <label className={cn("block text-sm font-medium mb-1.5", isDark ? "text-gray-300" : "text-gray-600")}>{t.auth.email}</label>
        <div className="relative">
          <Mail className={cn("absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5", isDark ? "text-gray-500" : "text-gray-400")} />
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
            className={cn(
              "w-full pl-11 pr-4 py-3 rounded-lg text-sm transition-colors",
              isDark ? "bg-[#1a1a1a] text-white placeholder-gray-500" : "bg-gray-100 text-gray-900 placeholder-gray-400",
              "border",
              errors.email ? "border-red-500" : cn(isDark ? "border-[#2a2a2a]" : "border-gray-200", "focus:border-lion")
            )}
          />
        </div>
        {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
      </div>

      <div>
        <label className={cn("block text-sm font-medium mb-1.5", isDark ? "text-gray-300" : "text-gray-600")}>{t.auth.password}</label>
        <div className="relative">
          <Lock className={cn("absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5", isDark ? "text-gray-500" : "text-gray-400")} />
          <input
            type={showPassword ? "text" : "password"}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder={t.auth.enterPassword}
            className={cn(
              "w-full pl-11 pr-11 py-3 rounded-lg text-sm transition-colors",
              isDark ? "bg-[#1a1a1a] text-white placeholder-gray-500" : "bg-gray-100 text-gray-900 placeholder-gray-400",
              "border",
              errors.password ? "border-red-500" : cn(isDark ? "border-[#2a2a2a]" : "border-gray-200", "focus:border-lion")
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
      </div>

      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className={cn("w-4 h-4 rounded text-lion focus:ring-lion", isDark ? "border-[#2a2a2a] bg-[#1a1a1a]" : "border-gray-200 bg-gray-100")}
          />
          <span className={cn("text-sm", isDark ? "text-gray-400" : "text-gray-500")}>{t.auth.rememberMe}</span>
        </label>
        <Link href="/forgot-password" className="text-sm text-gold hover:text-gold-light transition-colors">
          {t.auth.forgotPw}
        </Link>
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
            {t.auth.signingIn}
          </>
        ) : (
          t.auth.signIn
        )}
      </button>
    </form>
  );
}

export default function LoginPage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { t } = useI18n();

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
          <h1 className={cn("mt-4 text-2xl font-bold", isDark ? "text-white" : "text-gray-900")}>{t.auth.welcomeBack}</h1>
          <p className={cn("mt-1 text-sm", isDark ? "text-gray-400" : "text-gray-500")}>{t.auth.signInSubtitle}</p>
        </div>

        <Suspense fallback={
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-6 h-6 animate-spin text-[#4B5320]" />
          </div>
        }>
          <LoginForm />
        </Suspense>

        <p className={cn("mt-6 text-center text-sm", isDark ? "text-gray-400" : "text-gray-500")}>
          {t.auth.noAccount}{" "}
          <Link href="/register" className="text-gold hover:text-gold-light font-medium transition-colors">
            {t.auth.createOne}
          </Link>
        </p>
      </div>
    </div>
  );
}
