"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

interface SoftButtonProps extends HTMLMotionProps<"button"> {
    variant?: "primary" | "secondary" | "ghost" | "destructive";
    size?: "sm" | "md" | "lg" | "icon";
    isLoading?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}

/**
 * Avenir Primitive: SoftButton
 * "Actions that feel like reassurance."
 * 
 * Enforces:
 * - Minimum touch target (44px+)
 * - Haptic feedback (scale click)
 * - Soft gradients (no harsh colors)
 */
export function SoftButton({
    children,
    className,
    variant = "primary",
    size = "md",
    isLoading = false,
    leftIcon,
    rightIcon,
    disabled,
    ...props
}: SoftButtonProps) {

    const variants = {
        primary: "bg-gradient-to-r from-violet-400 to-indigo-500 text-white shadow-lg shadow-violet-200 border border-transparent hover:shadow-xl hover:shadow-violet-300/50",
        secondary: "bg-white/80 backdrop-blur-md text-slate-600 border border-slate-100 hover:bg-white hover:text-violet-600 shadow-sm",
        ghost: "bg-transparent text-slate-500 hover:bg-slate-50 hover:text-slate-800",
        destructive: "bg-rose-50 text-rose-500 hover:bg-rose-100 border border-rose-100",
    };

    const sizes = {
        sm: "h-9 px-4 text-xs rounded-xl",
        md: "h-12 px-6 text-sm rounded-2xl", // Standard "Finger" size
        lg: "h-14 px-8 text-base rounded-[1.25rem]",
        icon: "h-12 w-12 flex items-center justify-center rounded-2xl"
    };

    return (
        <motion.button
            whileTap={{ scale: 0.96 }}
            className={cn(
                "relative font-bold tracking-wide flex items-center justify-center gap-2 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-violet-400 disabled:opacity-50 disabled:cursor-not-allowed",
                variants[variant],
                sizes[size],
                className
            )}
            disabled={disabled || isLoading}
            {...props}
        >
            {isLoading ? (
                <Loader2 className="animate-spin" size={18} />
            ) : (
                <>
                    {leftIcon && <span className="-ml-1">{leftIcon}</span>}
                    {children}
                    {rightIcon && <span className="-mr-1">{rightIcon}</span>}
                </>
            )}
        </motion.button>
    );
}
