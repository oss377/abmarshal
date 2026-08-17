"use client";

import { forwardRef, type ButtonHTMLAttributes } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-lion text-white hover:bg-lion-light active:bg-lion-dark shadow-lg shadow-lion/20",
  secondary:
    "bg-dark-surface text-gray-200 hover:bg-dark-border border border-dark-border",
  outline:
    "border border-lion/40 text-lion-light hover:bg-lion/10 hover:border-lion/60",
  ghost:
    "text-gray-400 hover:text-gray-200 hover:bg-dark-surface",
  danger:
    "bg-red-600/90 text-white hover:bg-red-600 active:bg-red-700 shadow-lg shadow-red-600/20",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-xs gap-1.5 rounded-lg",
  md: "h-10 px-5 text-sm gap-2 rounded-xl",
  lg: "h-12 px-7 text-base gap-2.5 rounded-xl",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      disabled,
      type = "button",
      onClick,
      children,
      variant = "primary",
      size = "md",
      loading = false,
      ...props
    },
    ref
  ) => {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        onClick={onClick}
        className={cn(
          "inline-flex items-center justify-center font-medium transition-all duration-200",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lion focus-visible:ring-offset-2",
          isDark ? "focus-visible:ring-offset-dark" : "focus-visible:ring-offset-white",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" />}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button, type ButtonProps, type ButtonVariant, type ButtonSize };
