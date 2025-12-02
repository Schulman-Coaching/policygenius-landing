"use client";

import { forwardRef, ButtonHTMLAttributes } from "react";
import { LoaderIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-all duration-200 ease-out focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
      primary:
        "bg-teal-600 text-white hover:bg-teal-700 active:bg-teal-800 focus:ring-teal-500 dark:bg-teal-500 dark:hover:bg-teal-600",
      secondary:
        "bg-gray-100 text-gray-900 hover:bg-gray-200 active:bg-gray-300 focus:ring-gray-500 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700",
      outline:
        "border-2 border-teal-600 text-teal-600 hover:bg-teal-50 active:bg-teal-100 focus:ring-teal-500 dark:border-teal-400 dark:text-teal-400 dark:hover:bg-teal-950",
      ghost:
        "text-gray-700 hover:bg-gray-100 active:bg-gray-200 focus:ring-gray-500 dark:text-gray-300 dark:hover:bg-gray-800",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-sm rounded-md gap-1.5",
      md: "px-5 py-2.5 text-base rounded-lg gap-2",
      lg: "px-8 py-4 text-lg rounded-xl gap-2.5",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && (
          <LoaderIcon className="w-4 h-4 animate-spin" />
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
