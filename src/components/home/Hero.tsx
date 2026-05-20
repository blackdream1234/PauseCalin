"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from 'next/link';

export default function Hero() {
    return (
        <div className="relative w-full min-h-[85vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-teal-50/50 to-purple-50/50">

            {/* Background Decor */}
            <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-teal-200/20 rounded-full blur-[100px]" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-200/20 rounded-full blur-[100px]" />

            <div className="container mx-auto px-4 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="inline-block px-4 py-2 mb-6 rounded-full bg-white/60 backdrop-blur-sm border border-teal-100 text-teal-700 font-medium text-sm shadow-sm">
                        🌟 Crèche & Bébé Nurse à Toulouse
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gray-800 tracking-tight leading-tight">
                        Grandir en douceur chez <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-purple-400">Pause Câlin</span>
                    </h1>

                    <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Un espace bienveillant et sécurisé où chaque enfant s&apos;éveille à son rythme. De 10 semaines à 3 ans.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href="#contact"
                            className="px-8 py-4 rounded-full bg-teal-400 text-white font-semibold text-lg shadow-lg hover:bg-teal-500 hover:shadow-teal-400/30 transition-all flex items-center gap-2 group"
                        >
                            Pré-inscription
                            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                        </Link>
                        <Link
                            href="#decouvrir"
                            className="px-8 py-4 rounded-full bg-white text-gray-700 font-semibold text-lg shadow-md hover:bg-gray-50 transition-all border border-gray-100"
                        >
                            Découvrir nos locaux
                        </Link>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ delay: 1, duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
            >
                <div className="w-6 h-10 border-2 border-gray-300 rounded-full flex justify-center pt-2">
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                </div>
            </motion.div>
        </div>
    );
}
