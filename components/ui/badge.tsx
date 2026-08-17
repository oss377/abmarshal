"use client";

import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";

type BadgeVariant = "default" | "success" | "warning" | "danger" | "info";

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

function Badge({ variant = "default", children, className }: BadgeProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const variantStyles: Record<BadgeVariant, string> = {
    default: cn("border-dark-border", isDark ? "bg-dark-surface text-gray-300" : "bg-gray-100 text-gray-600"),
    success:
      "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    warning:
      "bg-amber-500/10 text-amber-400 border-amber-500/20",
    danger:
      "bg-red-500/10 text-red-400 border-red-500/20",
    info:
      "bg-blue-500/10 text-blue-400 border-blue-500/20",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

export { Badge, type BadgeProps, type BadgeVariant };
