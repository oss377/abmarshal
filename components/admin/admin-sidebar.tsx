"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/components/i18n-provider";
import {
  LayoutDashboard,
  Car,
  CalendarCheck,
  Users,
  MapPin,
  Tag,
  CreditCard,
  Star,
  FileText,
  BarChart3,
  Settings,
  Shield,
  LogOut,
  Menu,
  X,
  ChevronLeft,
} from "lucide-react";

export default function AdminSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { t } = useI18n();

  const navigation = [
    { name: t.adminSidebar.dashboard, href: "/admin", icon: LayoutDashboard },
    { name: t.adminSidebar.cars, href: "/admin/cars", icon: Car },
    { name: t.adminSidebar.bookings, href: "/admin/bookings", icon: CalendarCheck },
    { name: t.adminSidebar.customers, href: "/admin/customers", icon: Users },
    { name: t.adminSidebar.locations, href: "/admin/locations", icon: MapPin },
    { name: t.adminSidebar.promotions, href: "/admin/promotions", icon: Tag },
    { name: t.adminSidebar.reviews, href: "/admin/reviews", icon: Star },
    { name: t.adminSidebar.content, href: "/admin/content", icon: FileText },
    { name: t.adminSidebar.analytics, href: "/admin/analytics", icon: BarChart3 },
    { name: t.adminSidebar.settings, href: "/admin/settings", icon: Settings },
  ];

  function isActive(href: string) {
    if (href === "/admin") return pathname === "/admin";
    return pathname.startsWith(href);
  }

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div
        className={cn(
          "flex items-center h-16 shrink-0",
          isDark ? "border-b border-[#2a2a2a]" : "border-b border-gray-200",
          collapsed ? "justify-center px-2" : "px-5 gap-3"
        )}
      >
        <Link href="/admin" className="flex items-center gap-2 min-w-0">
          <img src="/lion-logo.png" alt="Lion" className="w-7 h-7 rounded-lg object-cover shrink-0" />
          {!collapsed && (
            <span className="text-xl font-bold tracking-wider bg-gradient-to-r from-[#556B2F] via-[#6B8E23] to-[#DAA520] bg-clip-text text-transparent whitespace-nowrap">
              LION ADMIN
            </span>
          )}
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {navigation.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded-lg text-sm font-medium transition-all duration-200",
                collapsed ? "justify-center px-2 py-3" : "px-3 py-2.5",
                active
                  ? "bg-[#4B5320]/20 text-[#D4A843] border border-[#4B5320]/30"
                  : cn(isDark ? "text-white/60 hover:text-white hover:bg-white/5" : "text-gray-500 hover:text-gray-900 hover:bg-gray-100", "border border-transparent")
              )}
              title={collapsed ? item.name : undefined}
            >
              <item.icon className={cn("shrink-0", collapsed ? "h-5 w-5" : "h-5 w-5")} />
              {!collapsed && <span>{item.name}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className={cn("p-3 space-y-2 shrink-0", isDark ? "border-t border-[#2a2a2a]" : "border-t border-gray-200")}>
        {/* Admin User */}
        <div
          className={cn(
            "flex items-center rounded-lg px-3 py-2.5",
            collapsed ? "justify-center" : "gap-3"
          )}
        >
          <div className="h-8 w-8 rounded-full overflow-hidden shrink-0">
            <img src="/lion-logo.png" alt="Admin" className="w-full h-full object-cover" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className={cn("text-sm font-medium truncate", isDark ? "text-white" : "text-gray-900")}>{t.adminSidebar.adminUser}</p>
              <p className={cn("text-xs truncate", isDark ? "text-white/40" : "text-gray-400")}>admin@lioncarrental.com</p>
            </div>
          )}
        </div>

        {/* Logout */}
        <button
          className={cn(
            "flex items-center gap-3 w-full rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
            isDark ? "text-white/60 hover:text-red-400 hover:bg-red-500/10" : "text-gray-500 hover:text-red-500 hover:bg-red-50",
            collapsed && "justify-center"
          )}
        >
          <LogOut className="h-5 w-5 shrink-0" />
          {!collapsed && <span>{t.adminSidebar.logout}</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile hamburger */}
      <button
        onClick={() => setMobileOpen(true)}
        className={cn(
          "fixed top-4 left-4 z-50 lg:hidden inline-flex items-center justify-center rounded-lg p-2 transition-colors",
          isDark ? "bg-[#111111] border border-[#2a2a2a] text-white/70 hover:text-white hover:bg-[#1a1a1a]" : "bg-white border border-gray-200 text-gray-500 hover:text-gray-900 hover:bg-gray-100"
        )}
        aria-label="Open sidebar"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Mobile overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 lg:hidden transition-all duration-300",
          mobileOpen ? "visible" : "invisible"
        )}
      >
        <div
          onClick={() => setMobileOpen(false)}
          className={cn(
            "absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300",
            mobileOpen ? "opacity-100" : "opacity-0"
          )}
        />
        <div
          className={cn(
            "absolute top-0 left-0 h-full w-64 shadow-2xl shadow-black/50 transition-transform duration-300 ease-out",
            isDark ? "bg-[#111111] border-r border-[#2a2a2a]" : "bg-white border-r border-gray-200",
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <div className={cn("flex items-center justify-end px-4 h-16", isDark ? "border-b border-[#2a2a2a]" : "border-b border-gray-200")}>
            <button
              onClick={() => setMobileOpen(false)}
              className={cn("rounded-lg p-2 transition-colors", isDark ? "text-white/70 hover:text-white hover:bg-white/10" : "text-gray-400 hover:text-gray-900 hover:bg-gray-100")}
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          {sidebarContent}
        </div>
      </div>

      {/* Desktop sidebar */}
      <div
        className={cn(
          "hidden lg:flex flex-col fixed top-0 left-0 h-screen z-30 transition-all duration-300",
          isDark ? "bg-[#111111] border-r border-[#2a2a2a]" : "bg-white border-r border-gray-200",
          collapsed ? "w-[68px]" : "w-64"
        )}
      >
        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed((c) => !c)}
          className={cn(
            "absolute -right-3 top-20 z-10 h-6 w-6 rounded-full flex items-center justify-center transition-colors",
            isDark ? "bg-[#1a1a1a] border border-[#2a2a2a] text-white/60 hover:text-white hover:bg-[#2a2a2a]" : "bg-white border border-gray-200 text-gray-400 hover:text-gray-900 hover:bg-gray-100"
          )}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <ChevronLeft
            className={cn(
              "h-3.5 w-3.5 transition-transform duration-300",
              collapsed && "rotate-180"
            )}
          />
        </button>

        {sidebarContent}
      </div>
    </>
  );
}
