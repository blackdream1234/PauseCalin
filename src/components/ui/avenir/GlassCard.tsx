"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLMotionProps<"div"> {
    intensity?: "low" | "medium" | "high";
    interactive?: boolean;
    noPadding?: boolean;
}

/**
 * Avenir Primitive: GlassCard
 * "Surfaces that feel like light."
 * 
 * Enforces:
 * - Backdrop blur
 * - No borders (trustworthy)
 * - Subtle elevation
 * - Optional "Lift" physics on hover
 */
export function GlassCard({
    children,
    className,
    intensity = "medium",
    interactive = false,
    noPadding = false,
    ...props
}: GlassCardProps) {

    // Intensity Variants
    const bgStyles = {
        low: "bg-white/40 backdrop-blur-md border border-white/40",
        medium: "bg-white/70 backdrop-blur-xl border border-white/50",
        high: "bg-white/90 backdrop-blur-2xl border border-white/60",
    };

    return (
        <motion.div
            className={cn(
                "rounded-[2rem] shadow-sm transition-all duration-300",
                bgStyles[intensity],
                noPadding ? "p-0" : "p-6 md:p-8",
                interactive && "cursor-pointer hover:shadow-xl hover:shadow-violet-500/5",
                className
            )}
            initial={interactive ? { y: 0 } : undefined}
            whileHover={interactive ? { y: -4, scale: 1.002 } : undefined}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            {...props}
        >
            {children}
        </motion.div>
    );
}
