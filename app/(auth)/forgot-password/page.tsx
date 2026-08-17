"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Loader2, ArrowLeft, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

export default function ForgotPasswordPage() {
  const { addToast } = useToast();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { t } = useI18n();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function validate() {
    if (!email) {
      setError(t.auth.emailRequired);
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(t.auth.invalidEmail);
      return false;
    }
    setError("");
    return true;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 1500));
      setSubmitted(true);
      addToast(t.auth.resetLinkSent, "success");
    } catch {
      addToast(t.auth.resetLinkFailed, "error");
    } finally {
      setLoading(false);
    }
  }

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
          <h1 className={cn("mt-4 text-2xl font-bold", isDark ? "text-white" : "text-gray-900")}>{t.auth.forgotPassword}</h1>
          <p className={cn("mt-1 text-sm", isDark ? "text-gray-400" : "text-gray-500")}>
            {t.auth.forgotSubtitle}
          </p>
        </div>

        {submitted ? (
          <div className="text-center space-y-6">
            <div className="mx-auto w-16 h-16 rounded-full bg-lion/20 flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-lion-light" />
            </div>
            <div>
              <h2 className={cn("text-lg font-semibold", isDark ? "text-white" : "text-gray-900")}>{t.auth.checkEmail}</h2>
              <p className={cn("mt-2 text-sm", isDark ? "text-gray-400" : "text-gray-500")}>
                {t.auth.checkEmailDesc}{" "}
                <span className="text-gold font-medium">{email}</span>.
              </p>
            </div>
            <button
              onClick={() => {
                setSubmitted(false);
                setEmail("");
              }}
              className={cn(
                "w-full py-3 rounded-lg font-semibold text-sm text-white",
                "bg-lion hover:bg-lion-light active:bg-lion-dark",
                "transition-all duration-200"
              )}
            >
              {t.auth.resendLink}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className={cn("block text-sm font-medium mb-1.5", isDark ? "text-gray-300" : "text-gray-600")}>{t.auth.email}</label>
              <div className="relative">
                <Mail className={cn("absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5", isDark ? "text-gray-500" : "text-gray-400")} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="you@example.com"
                  className={cn(
                    "w-full pl-11 pr-4 py-3 rounded-lg text-sm transition-colors",
                    isDark ? "bg-[#1a1a1a] text-white placeholder-gray-500" : "bg-gray-100 text-gray-900 placeholder-gray-400",
                    "border",
                    error ? "border-red-500" : cn(isDark ? "border-[#2a2a2a]" : "border-gray-200", "focus:border-lion")
                  )}
                />
              </div>
              {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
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
                  {t.auth.sending}
                </>
              ) : (
                t.auth.sendResetLink
              )}
            </button>
          </form>
        )}

        <div className="mt-6 text-center">
          <Link
            href="/login"
            className={cn("inline-flex items-center gap-2 text-sm transition-colors", isDark ? "text-gray-400 hover:text-gray-200" : "text-gray-500 hover:text-gray-700")}
          >
            <ArrowLeft className="w-4 h-4" />
            {t.auth.backToLogin}
          </Link>
        </div>
      </div>
    </div>
  );
}
