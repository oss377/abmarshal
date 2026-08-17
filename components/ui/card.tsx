"use client";

import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";

interface CardProps extends HTMLAttributes<HTMLDivElement> {}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, children, ...props }, ref) => {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    return (
      <div
        ref={ref}
        className={cn(
          "relative rounded-2xl p-6",
          isDark ? "bg-dark-card/80" : "bg-white",
          "backdrop-blur-xl",
          isDark ? "border border-dark-border/50" : "border border-gray-200",
          "transition-all duration-300",
          "hover:border-lion/20 hover:shadow-[0_0_30px_rgba(75,83,32,0.15)]",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

const CardHeader = forwardRef<HTMLDivElement, CardProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("mb-4", className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

CardHeader.displayName = "CardHeader";

const CardTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className, children, ...props }, ref) => {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    return (
      <h3
        ref={ref}
        className={cn("text-lg font-semibold", isDark ? "text-gray-100" : "text-gray-900", className)}
        {...props}
      >
        {children}
      </h3>
    );
  }
);

CardTitle.displayName = "CardTitle";

const CardDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className, children, ...props }, ref) => {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    return (
      <p
        ref={ref}
        className={cn("text-sm", isDark ? "text-gray-400" : "text-gray-500", className)}
        {...props}
      >
        {children}
      </p>
    );
  }
);

CardDescription.displayName = "CardDescription";

const CardContent = forwardRef<HTMLDivElement, CardProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn(className)} {...props}>
        {children}
      </div>
    );
  }
);

CardContent.displayName = "CardContent";

const CardFooter = forwardRef<HTMLDivElement, CardProps>(
  ({ className, children, ...props }, ref) => {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    return (
      <div
        ref={ref}
        className={cn(
          "mt-4 pt-4 flex items-center",
          isDark ? "border-t border-dark-border/50" : "border-t border-gray-200",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

CardFooter.displayName = "CardFooter";

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };
