"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, Search, ChevronDown, User } from "lucide-react";
import AdminSidebar from "@/components/admin/admin-sidebar";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === "dark";

  return (
    <div className={`min-h-screen ${isDark ? "bg-[#0a0a0a]" : "bg-gray-50"}`}>
      <AdminSidebar />

      {/* Main content area */}
      <div className="lg:pl-64 transition-all duration-300">
        {/* Top bar */}
        <header className={`sticky top-0 z-20 h-16 backdrop-blur-xl border-b ${isDark ? "bg-[#0a0a0a]/80 border-[#2a2a2a]" : "bg-white/80 border-gray-200"}`}>
          <div className="flex items-center justify-between h-full px-4 lg:px-6">
            {/* Left spacer for mobile hamburger */}
            <div className="w-10 lg:hidden" />

            {/* Search */}
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className={`absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 ${isDark ? "text-white/30" : "text-gray-400"}`} />
                <input
                  type="text"
                  placeholder={t.admin.search}
                  className={`w-full pl-10 pr-4 py-2 border rounded-lg text-sm focus:outline-none focus:border-[#4B5320]/50 focus:ring-1 focus:ring-[#4B5320]/30 transition-all ${isDark ? "bg-[#111111] border-[#2a2a2a] text-white placeholder:text-white/30" : "bg-white border-gray-200 text-gray-900 placeholder:text-gray-400"}`}
                />
              </div>
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-3">
              {/* Notifications */}
              <button className={`relative p-2 rounded-lg transition-colors ${isDark ? "text-white/60 hover:text-white hover:bg-white/5" : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"}`}>
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500" />
              </button>

              {/* Divider */}
              <div className={`h-6 w-px ${isDark ? "bg-[#2a2a2a]" : "bg-gray-200"}`} />

              {/* Admin dropdown */}
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen((o) => !o)}
                  className={`flex items-center gap-2 px-2 py-1.5 rounded-lg transition-colors ${isDark ? "hover:bg-white/5" : "hover:bg-gray-100"}`}
                >
                  <div className="h-8 w-8 rounded-full overflow-hidden">
                    <img src="/lion-logo.png" alt="Admin" className="w-full h-full object-cover" />
                  </div>
                  <div className="hidden sm:block text-left">
                    <p className={`text-sm font-medium leading-none ${isDark ? "text-white" : "text-gray-900"}`}>{t.admin.adminUser}</p>
                    <p className={`text-xs mt-0.5 ${isDark ? "text-white/40" : "text-gray-500"}`}>{t.admin.adminEmail}</p>
                  </div>
                  <ChevronDown className={`h-4 w-4 hidden sm:block ${isDark ? "text-white/40" : "text-gray-400"}`} />
                </button>

                {/* Dropdown menu */}
                {dropdownOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-30"
                      onClick={() => setDropdownOpen(false)}
                    />
                    <div className={`absolute right-0 top-full mt-2 w-48 border rounded-xl shadow-2xl py-1 z-40 ${isDark ? "bg-[#111111] border-[#2a2a2a] shadow-black/50" : "bg-white border-gray-200 shadow-gray-200/50"}`}>
                      <div className={`px-4 py-3 border-b ${isDark ? "border-[#2a2a2a]" : "border-gray-100"}`}>
                        <p className={`text-sm font-medium ${isDark ? "text-white" : "text-gray-900"}`}>{t.admin.adminUser}</p>
                        <p className={`text-xs mt-0.5 ${isDark ? "text-white/40" : "text-gray-500"}`}>{t.admin.adminEmail}</p>
                      </div>
                      <Link
                        href="/admin/settings"
                        onClick={() => setDropdownOpen(false)}
                        className={`block px-4 py-2 text-sm transition-colors ${isDark ? "text-white/60 hover:text-white hover:bg-white/5" : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"}`}
                      >
                        {t.admin.settings}
                      </Link>
                      <button className={`w-full text-left px-4 py-2 text-sm transition-colors ${isDark ? "text-red-400 hover:bg-red-500/10" : "text-red-600 hover:bg-red-50"}`}>
                        {t.admin.logout}
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
}
