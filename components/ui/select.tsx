"use client";

import { forwardRef, type SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  options: { value: string; label: string }[];
  placeholder?: string;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, icon, options, placeholder, id, ...props }, ref) => {
    const { theme } = useTheme();
    const isDark = theme === "dark";
    const selectId = id || label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={selectId}
            className={cn("block text-sm font-medium mb-1.5", isDark ? "text-gray-300" : "text-gray-600")}
          >
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className={cn("absolute left-3 top-1/2 -translate-y-1/2", isDark ? "text-gray-500" : "text-gray-400")}>
              {icon}
            </div>
          )}
          <select
            ref={ref}
            id={selectId}
            className={cn(
              "w-full h-10 px-3 text-sm appearance-none",
              "bg-dark-surface border border-dark-border rounded-xl",
              isDark ? "text-gray-200" : "text-gray-800",
              "transition-all duration-200",
              "focus:outline-none focus:ring-2 focus:ring-lion/40 focus:border-lion/60",
              "disabled:opacity-50 disabled:cursor-not-allowed",
              icon && "pl-10",
              error && "border-red-500/60 focus:ring-red-500/40 focus:border-red-500/60",
              className
            )}
            {...props}
          >
            {placeholder && (
              <option value="" disabled className={cn(isDark ? "text-gray-600" : "text-gray-400", "bg-dark-surface")}>
                {placeholder}
              </option>
            )}
            {options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                className={cn("bg-dark-surface", isDark ? "text-gray-200" : "text-gray-800")}
              >
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown className={cn("absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none", isDark ? "text-gray-500" : "text-gray-400")} />
        </div>
        {error && (
          <p className="mt-1.5 text-xs text-red-400">{error}</p>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";

export { Select, type SelectProps };
