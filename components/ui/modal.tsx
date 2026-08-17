"use client";

import { useEffect, useCallback } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";

type ModalSize = "sm" | "md" | "lg" | "xl";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: ModalSize;
  className?: string;
}

const sizeStyles: Record<ModalSize, string> = {
  sm: "max-w-md",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
};

function Modal({ isOpen, onClose, title, children, size = "md", className }: ModalProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const handleEscape = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleEscape]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in"
        onClick={onClose}
      />
      <div
        className={cn(
          "relative w-full mx-4",
          isDark ? "bg-dark-card" : "bg-white",
          isDark ? "border border-dark-border/50" : "border border-gray-200",
          "rounded-2xl shadow-2xl",
          "animate-in zoom-in-95 fade-in",
          sizeStyles[size],
          className
        )}
      >
        {title && (
          <div className={cn("flex items-center justify-between px-6 py-4", isDark ? "border-b border-dark-border/50" : "border-b border-gray-200")}>
            <h2 className={cn("text-lg font-semibold", isDark ? "text-gray-100" : "text-gray-900")}>{title}</h2>
            <button
              onClick={onClose}
              className={cn("p-1 rounded-lg transition-colors", isDark ? "text-gray-500 hover:text-gray-300 hover:bg-dark-surface" : "text-gray-400 hover:text-gray-600 hover:bg-gray-100")}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}
        {!title && (
          <button
            onClick={onClose}
            className={cn("absolute top-4 right-4 p-1 rounded-lg transition-colors", isDark ? "text-gray-500 hover:text-gray-300 hover:bg-dark-surface" : "text-gray-400 hover:text-gray-600 hover:bg-gray-100")}
          >
            <X className="w-5 h-5" />
          </button>
        )}
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

export { Modal, type ModalProps, type ModalSize };
