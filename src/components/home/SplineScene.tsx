"use client";

import { createElement, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import Script from "next/script";
import { SPLINE_SCENE_URL } from "@/lib/spline-config";

interface SplineSceneProps {
  className?: string;
  height?: number;
}

export default function SplineScene({ className = "", height = 560 }: SplineSceneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isNear, setIsNear] = useState(false);
  const hasScene = SPLINE_SCENE_URL.trim().length > 0;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNear(true);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "200px 0px" }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`relative w-full overflow-hidden rounded-3xl shadow-warm-xl ${className}`}
      style={{ height }}
    >
      {isNear && hasScene ? (
        <>
          <Script
            type="module"
            src="https://unpkg.com/@splinetool/viewer@latest/build/spline-viewer.js"
            strategy="lazyOnload"
          />
          {createElement("spline-viewer", {
            url: SPLINE_SCENE_URL,
            style: { width: "100%", height: "100%" },
          })}
        </>
      ) : (
        <SplinePlaceholder />
      )}
    </div>
  );
}

function SplinePlaceholder() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-cream via-peach-100/40 to-mint">
      <motion.div
        className="absolute top-[8%] left-[8%] w-[220px] h-[220px] bg-peach/60 rounded-full blur-[60px]"
        animate={shouldReduceMotion ? {} : { x: [0, 70, 0], y: [0, 45, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[10%] right-[10%] w-[260px] h-[260px] bg-sage/55 rounded-full blur-[70px]"
        animate={shouldReduceMotion ? {} : { x: [0, -60, 0], y: [0, -45, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-[35%] right-[25%] w-[180px] h-[180px] bg-coral-200/55 rounded-full blur-[55px]"
        animate={shouldReduceMotion ? {} : { x: [0, 50, -50, 0], y: [0, -40, 40, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[30%] left-[20%] w-[140px] h-[140px] bg-mint-300/70 rounded-full blur-[45px]"
        animate={shouldReduceMotion ? {} : { x: [0, -40, 0], y: [0, 55, 0], scale: [1, 1.18, 1] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="absolute top-[18%] left-[22%] w-16 h-16 rounded-2xl bg-white/70 shadow-warm animate-float" style={{ animationDelay: "0s" }} />
      <div className="absolute bottom-[22%] right-[20%] w-20 h-20 rounded-full bg-white/60 shadow-warm animate-float" style={{ animationDelay: "1.5s" }} />
      <div className="absolute top-[55%] left-[42%] w-12 h-12 rounded-xl bg-white/70 shadow-warm animate-float" style={{ animationDelay: "3s" }} />

      <div className="absolute inset-0 flex items-center justify-center">
        <Sparkles size={40} className="text-peach-400 animate-breathe" />
      </div>

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/70 border border-beige-200/60 text-brown-100 text-xs font-medium whitespace-nowrap">
        Bientôt : une scène 3D signée Pause Câlin
      </div>
    </div>
  );
}
