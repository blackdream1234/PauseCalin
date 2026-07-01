"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface StaggerContainerProps {
    children: React.ReactNode;
    className?: string;
    delay?: number;
}

/**
 * Avenir Primitive: StaggerContainer
 * "Information flows, it doesn't dump."
 */
export function StaggerContainer({ children, className, delay = 0.05 }: StaggerContainerProps) {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: delay
            }
        }
    };

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className={cn(className)}
        >
            {children}
        </motion.div>
    );
}

export const staggerItem = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.25 } }
};
