"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MotionPageProps {
    children: React.ReactNode;
    className?: string;
}

/**
 * Avenir Primitive: MotionPage
 * "Arrivals should feel like a deep breath."
 * 
 * Enforces:
 * - <300ms transition
 * - Ease-out curve
 * - Slide Up + Fade In
 */
export function MotionPage({ children, className }: MotionPageProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{
                duration: 0.28, // 280ms (<300ms rule)
                ease: "easeOut"
            }}
            className={cn("w-full h-full", className)}
        >
            {children}
        </motion.div>
    );
}
