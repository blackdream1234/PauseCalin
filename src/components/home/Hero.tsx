"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const HERO_IMAGES = [
  "/images/cover.jpg",
  "/images/locaux-leveil/EXT_LEVEIL_1.jpg",
  "/images/locaux-pap/EXT_PAP_1.jpg",
  "/images/locaux-leveil/INT_LEVEIL_10.jpg",
];

const ROTATING_WORDS = [
  "grandir à son rythme",
  "s'épanouir en confiance",
  "explorer le monde",
  "s'émerveiller chaque jour",
];

export default function Hero() {
  const [imageIndex, setImageIndex] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const imageTimer = setInterval(
      () => setImageIndex((i) => (i + 1) % HERO_IMAGES.length),
      4500
    );
    const wordTimer = setInterval(
      () => setWordIndex((i) => (i + 1) % ROTATING_WORDS.length),
      3000
    );
    return () => {
      clearInterval(imageTimer);
      clearInterval(wordTimer);
    };
  }, []);

  return (
    <section className="relative w-full min-h-[92vh] flex items-center overflow-hidden bg-cream">
      {/* Soft background shapes */}
      <motion.div
        className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-peach-100/60 rounded-full blur-[100px]"
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-sage-100/60 rounded-full blur-[100px]"
        animate={{ x: [0, -30, 0], y: [0, -25, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-[40%] left-[50%] w-[300px] h-[300px] bg-mint/40 rounded-full blur-[80px]"
        animate={{ x: [0, 25, -25, 0], y: [0, -20, 20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="max-w-[1200px] mx-auto px-5 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center py-24 lg:py-0">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="order-2 lg:order-1"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-peach-100/80 border border-peach-200/60 text-peach-400 font-medium text-sm">
              <span className="text-base">🌿</span>
              Crèche associative à Toulouse
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold mb-6 text-brown leading-[1.15] tracking-tight font-serif min-h-[2.3em] lg:min-h-[2.5em]">
              Un cocon de douceur pour{" "}
              <span className="relative inline-block align-top text-transparent bg-clip-text bg-gradient-to-r from-peach to-coral">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={wordIndex}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="inline-block"
                  >
                    {ROTATING_WORDS[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg text-brown-100 mb-8 max-w-xl leading-relaxed">
              Pause Câlin accueille les tout-petits dans un environnement chaleureux,
              sécurisé et bienveillant à Toulouse. De 10 semaines à 3 ans.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-start gap-4 mb-8">
              <Link
                href="#locaux"
                className="group px-7 py-3.5 rounded-full bg-peach text-white font-semibold text-base shadow-warm hover:shadow-warm-lg hover:bg-peach-400 transition-all duration-300 flex items-center gap-2"
              >
                Découvrir nos espaces
                <ArrowRight
                  className="group-hover:translate-x-1 transition-transform"
                  size={18}
                />
              </Link>
              <Link
                href="#contact"
                className="px-7 py-3.5 rounded-full bg-white text-brown font-semibold text-base shadow-card hover:shadow-card-hover transition-all duration-300 border border-beige-300/80"
              >
                Nous contacter
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-4 text-sm text-brown-100">
              <TrustBadge emoji="📋" text="Association loi 1901" />
              <TrustBadge emoji="💛" text="Accueil bienveillant" />
              <TrustBadge emoji="🏠" text="Deux lieux adaptés" />
            </div>
          </motion.div>

          {/* Right: Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative w-full aspect-[4/3] lg:aspect-[3/4] rounded-3xl overflow-hidden shadow-warm-xl">
              <AnimatePresence mode="sync">
                <motion.div
                  key={imageIndex}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src={HERO_IMAGES[imageIndex]}
                    alt="Espace chaleureux de la crèche Pause Câlin à Toulouse"
                    fill
                    className="object-cover"
                    priority={imageIndex === 0}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    quality={85}
                  />
                </motion.div>
              </AnimatePresence>
              {/* Warm overlay for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-brown/10 via-transparent to-transparent pointer-events-none" />

              {/* Slide indicators */}
              <div className="absolute bottom-4 right-4 z-10 flex gap-1.5">
                {HERO_IMAGES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setImageIndex(i)}
                    aria-label={`Voir la photo ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === imageIndex ? "w-6 bg-white" : "w-1.5 bg-white/50"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Decorative floating card */}
            <div className="absolute -bottom-4 -left-4 lg:-left-8 bg-white rounded-2xl p-4 shadow-warm-lg border border-beige-200/80 hidden sm:flex items-center gap-3 animate-float">
              <div className="w-10 h-10 rounded-xl bg-sage-100 flex items-center justify-center text-lg">
                👶
              </div>
              <div>
                <p className="text-sm font-bold text-brown">10 sem. – 3 ans</p>
                <p className="text-xs text-brown-100">Accueil personnalisé</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden lg:block"
      >
        <ChevronDown className="text-brown-100/50" size={28} />
      </motion.div>

      {/* Bottom wave transition */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10 pointer-events-none">
        <svg
          viewBox="0 0 1200 100"
          preserveAspectRatio="none"
          className="relative block w-full h-[50px] md:h-[80px]"
          fill="#FFF8EF"
        >
          <path d="M0,40 C200,80 400,0 600,40 C800,80 1000,0 1200,40 L1200,100 L0,100 Z" />
        </svg>
      </div>
    </section>
  );
}

function TrustBadge({ emoji, text }: { emoji: string; text: string }) {
  return (
    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 border border-beige-200/60 shadow-sm">
      <span className="text-sm">{emoji}</span>
      <span className="text-xs font-medium">{text}</span>
    </div>
  );
}
