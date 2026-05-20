"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination, Keyboard } from 'swiper/modules'; // Swiper 9+ syntax
import { X, Maximize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface GalleryCarouselProps {
    images: string[];
    title: string;
}

export default function GalleryCarousel({ images, title }: GalleryCarouselProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [initialSlide, setInitialSlide] = useState(0);

    const openModal = (index: number) => {
        setInitialSlide(index);
        setIsOpen(true);
    };

    return (
        <div className="w-full py-8">
            <h3 className="text-2xl font-bold mb-6 text-gray-800 text-center">{title}</h3>

            {/* Main Carousel */}
            <Swiper
                modules={[Autoplay, Navigation, Pagination]}
                spaceBetween={20}
                slidesPerView={1}
                navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 3500, disableOnInteraction: false }}
                breakpoints={{
                    640: { slidesPerView: 2 },
                    1024: { slidesPerView: 3 },
                }}
                className="rounded-xl overflow-hidden shadow-sm"
            >
                {images.map((src, index) => (
                    <SwiperSlide key={index} className="group cursor-pointer" onClick={() => openModal(index)}>
                        <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                            <Image
                                src={src}
                                alt={`${title} - Photo ${index + 1}`}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                <Maximize2 className="text-white drop-shadow-md" size={32} />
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
                        className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
                        onClick={(e) => {
                            if (e.target === e.currentTarget) setIsOpen(false);
                        }}
                    >
                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute top-4 right-4 text-white hover:text-gray-300 p-2 z-10"
                        >
                            <X size={40} />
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
                                    <SwiperSlide key={`modal-${index}`} className="flex items-center justify-center h-full w-full">
                                        <div className="relative w-full h-full">
                                            <Image
                                                src={src}
                                                alt={`${title} - Fullscreen ${index + 1}`}
                                                fill
                                                className="object-contain"
                                                quality={90}
                                                priority={index === initialSlide}
                                            />
                                        </div>
                                    </SwiperSlide>
                                ))}

                                {/* Custom Nav Buttons for Modal could be added or default Swiper nav used (added above) */}
                            </Swiper>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
