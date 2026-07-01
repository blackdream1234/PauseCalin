"use client";

import { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination, Keyboard } from "swiper/modules";
import { X, Maximize2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface GalleryCarouselProps {
  images: string[];
  title: string;
}

export default function GalleryCarousel({
  images,
  title,
}: GalleryCarouselProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [initialSlide, setInitialSlide] = useState(0);

  const openModal = (index: number) => {
    setInitialSlide(index);
    setIsOpen(true);
  };

  return (
    <div className="w-full">
      {title && (
        <h3 className="text-xl md:text-2xl font-bold mb-5 text-brown font-serif text-center">
          {title}
        </h3>
      )}

      {/* Main Carousel */}
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        spaceBetween={16}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        breakpoints={{
          640: { slidesPerView: 2, spaceBetween: 16 },
          1024: { slidesPerView: 3, spaceBetween: 20 },
        }}
        className="rounded-2xl overflow-hidden pb-10"
      >
        {images.map((src, index) => (
          <SwiperSlide
            key={index}
            className="group cursor-pointer"
            onClick={() => openModal(index)}
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-beige-200/50 shadow-card">
              <Image
                src={src}
                alt={`${title || "Espace"} – Photo ${index + 1}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                loading={index < 3 ? "eager" : "lazy"}
                quality={75}
              />
              <div className="absolute inset-0 bg-brown/0 group-hover:bg-brown/10 transition-colors duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 rounded-full p-2.5 shadow-warm">
                  <Maximize2 className="text-brown" size={20} />
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-brown-300/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsOpen(false);
            }}
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-white hover:text-peach-200 p-2 z-10 transition-colors"
              aria-label="Fermer"
            >
              <X size={36} />
            </button>

            <div className="w-full h-full max-w-6xl max-h-[90vh]">
              <Swiper
                modules={[Navigation, Keyboard]}
                initialSlide={initialSlide}
                spaceBetween={40}
                slidesPerView={1}
                navigation
                keyboard={{ enabled: true }}
                className="h-full w-full flex items-center"
              >
                {images.map((src, index) => (
                  <SwiperSlide
                    key={`modal-${index}`}
                    className="flex items-center justify-center h-full w-full"
                  >
                    <div className="relative w-full h-full">
                      <Image
                        src={src}
                        alt={`${title || "Espace"} – Plein écran ${index + 1}`}
                        fill
                        className="object-contain"
                        quality={85}
                        loading={index === initialSlide ? "eager" : "lazy"}
                        priority={index === initialSlide}
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
