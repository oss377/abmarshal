"use client";

import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const { theme } = useTheme();
    const isDark = theme === "dark";
    const textareaId = id || label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={textareaId}
            className={cn("block text-sm font-medium mb-1.5", isDark ? "text-gray-300" : "text-gray-600")}
          >
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          className={cn(
            "w-full min-h-[80px] px-3 py-2.5 text-sm",
            "bg-dark-surface border border-dark-border rounded-xl resize-y",
            isDark ? "text-gray-200" : "text-gray-800",
            isDark ? "placeholder:text-gray-600" : "placeholder:text-gray-400",
            "transition-all duration-200",
            "focus:outline-none focus:ring-2 focus:ring-lion/40 focus:border-lion/60",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            error && "border-red-500/60 focus:ring-red-500/40 focus:border-red-500/60",
            className
          )}
          {...props}
        />
        {error && (
          <p className="mt-1.5 text-xs text-red-400">{error}</p>
        )}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";

export { Textarea, type TextareaProps };
