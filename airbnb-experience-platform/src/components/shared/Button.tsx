"use client";
import { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "outline";
};

export default function Button({ variant = "primary", className, ...props }: ButtonProps) {
  return (
    <button
      className={clsx(
        "px-4 py-2 rounded-lg font-semibold transition-all duration-200",
        variant === "primary"
          ? "bg-rose-500 text-white hover:bg-rose-600 active:scale-95 shadow-md"
          : variant === "secondary"
          ? "bg-gray-100 text-gray-900 hover:bg-gray-200 active:scale-95"
          : "border-2 border-gray-300 text-gray-900 hover:border-gray-400 bg-white active:scale-95",
        className
      )}
      {...props}
    />
  );
}
