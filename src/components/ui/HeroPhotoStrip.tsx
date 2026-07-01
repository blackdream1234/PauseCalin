"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

interface HeroPhotoStripProps {
  images: string[];
  alt: string;
  intervalMs?: number;
  className?: string;
}

export default function HeroPhotoStrip({
  images,
  alt,
  intervalMs = 4500,
  className = "",
}: HeroPhotoStripProps) {
  const [index, setIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % images.length),
      intervalMs
    );
    return () => clearInterval(timer);
  }, [images.length, intervalMs]);

  return (
    <div
      className={`relative w-full h-[220px] md:h-[320px] rounded-3xl overflow-hidden shadow-warm-xl ${className}`}
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={index}
          initial={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 1.06 }
          }
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 1.2, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src={images[index]}
            alt={alt}
            fill
            className="object-cover"
            loading="lazy"
            sizes="100vw"
            quality={85}
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-brown/10 via-transparent to-transparent pointer-events-none" />
    </div>
  );
}
