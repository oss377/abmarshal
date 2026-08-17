"use client";

import { cn } from "@/lib/utils";
import { Button } from "./button";
import { useTheme } from "@/components/theme-provider";

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  className,
}: EmptyStateProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-12 px-6 text-center",
        className
      )}
    >
      <div className={cn("mb-4 p-4 rounded-2xl bg-dark-surface border border-dark-border/50", isDark ? "text-gray-500" : "text-gray-400")}>
        {icon}
      </div>
      <h3 className={cn("text-lg font-medium mb-1", isDark ? "text-gray-200" : "text-gray-800")}>{title}</h3>
      {description && (
        <p className={cn("text-sm max-w-sm mb-6", isDark ? "text-gray-500" : "text-gray-500")}>{description}</p>
      )}
      {actionLabel && onAction && (
        <Button variant="primary" size="md" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

export { EmptyState, type EmptyStateProps };
