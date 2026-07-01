"use client";

import { motion, useReducedMotion } from "framer-motion";

interface AmbientBlobsProps {
  colorTop: string;
  colorBottom: string;
  sizeTop?: number;
  sizeBottom?: number;
  mirror?: boolean;
}

export default function AmbientBlobs({
  colorTop,
  colorBottom,
  sizeTop = 400,
  sizeBottom = 350,
  mirror = false,
}: AmbientBlobsProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      <motion.div
        className={`absolute top-[-10%] ${mirror ? "left-[-5%]" : "right-[-5%]"} ${colorTop} rounded-full blur-[100px]`}
        style={{ width: sizeTop, height: sizeTop }}
        animate={
          shouldReduceMotion
            ? {}
            : { x: mirror ? [0, -30, 0] : [0, 30, 0], y: [0, 20, 0] }
        }
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className={`absolute bottom-[-10%] ${mirror ? "right-[-5%]" : "left-[-5%]"} ${colorBottom} rounded-full blur-[100px]`}
        style={{ width: sizeBottom, height: sizeBottom }}
        animate={
          shouldReduceMotion
            ? {}
            : { x: mirror ? [0, 25, 0] : [0, -25, 0], y: [0, -20, 0] }
        }
        transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
      />
    </>
  );
}
