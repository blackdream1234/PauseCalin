"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 z-50 relative">
                    {/* Logo Placeholder */}
                    <div className="w-8 h-8 rounded-full bg-teal-200 flex items-center justify-center text-teal-700 font-bold">
                        P
                    </div>
                    <span className="font-bold text-xl text-gray-800 tracking-tight">Pause Câlin</span>
                </Link>

                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
                    <Link href="/" className="hover:text-teal-500 transition-colors">Accueil</Link>
                    <Link href="#projets" className="hover:text-teal-500 transition-colors">Projet Éducatif</Link>
                    <Link href="#equipe" className="hover:text-teal-500 transition-colors">L&apos;Équipe</Link>
                    <Link href="#contact" className="hover:text-teal-500 transition-colors">Contact</Link>
                </div>

                <div className="flex items-center gap-4">
                    <Link
                        href="/login"
                        className="hidden md:block px-5 py-2 rounded-full bg-teal-100 text-teal-700 font-semibold hover:bg-teal-200 transition-colors text-sm"
                    >
                        Espace Parents
                    </Link>
                    <button
                        className="md:hidden p-2 text-gray-600 z-50 relative"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 bg-white z-40 pt-20 px-4 md:hidden flex flex-col gap-6"
                    >
                        <div className="flex flex-col gap-6 text-lg font-medium text-gray-800 text-center">
                            <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>Accueil</Link>
                            <Link href="#projets" onClick={() => setIsMobileMenuOpen(false)}>Projet Éducatif</Link>
                            <Link href="#equipe" onClick={() => setIsMobileMenuOpen(false)}>L&apos;Équipe</Link>
                            <Link href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
                            <hr className="border-gray-100" />
                            <Link
                                href="/login"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="px-5 py-3 rounded-xl bg-teal-500 text-white font-bold shadow-lg"
                            >
                                Espace Parents
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
