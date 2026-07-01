"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <nav
      className={`fixed w-full top-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-cream/90 backdrop-blur-xl border-b border-beige-300/60 shadow-warm py-2"
          : "bg-cream/60 backdrop-blur-md py-4"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-5 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 z-50 relative group">
          <div className="w-10 h-10 rounded-2xl bg-peach-100 flex items-center justify-center text-peach font-bold group-hover:bg-peach-200 transition-colors duration-300 font-serif text-lg">
            P
          </div>
          <span className="font-bold text-xl text-brown tracking-tight font-serif">
            Pause Câlin
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8 text-[15px] font-medium text-brown-100">
          <NavLink href="/">Accueil</NavLink>
          <NavLink href="/petit-a-petit">Petit à Petit</NavLink>
          <NavLink href="/#locaux">Nos Espaces</NavLink>
          <NavLink href="/projet-educatif">Projet Éducatif</NavLink>
          <NavLink href="/contact">Contact</NavLink>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="hidden md:block px-6 py-2.5 rounded-full bg-peach/10 text-peach-400 font-semibold hover:bg-peach hover:text-white transition-all duration-300 text-sm border border-peach/20 hover:border-peach hover:shadow-warm"
          >
            Espace Parents
          </Link>
          <button
            className="md:hidden p-2 text-brown z-50 relative"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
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
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 bg-cream z-40 pt-24 px-6 md:hidden flex flex-col"
          >
            <div className="flex flex-col gap-1 text-lg font-medium text-brown text-center">
              <MobileLink href="/" onClick={() => setIsMobileMenuOpen(false)}>
                Accueil
              </MobileLink>
              <MobileLink href="/petit-a-petit" onClick={() => setIsMobileMenuOpen(false)}>
                Petit à Petit
              </MobileLink>
              <MobileLink href="/#locaux" onClick={() => setIsMobileMenuOpen(false)}>
                Nos Espaces
              </MobileLink>
              <MobileLink href="/projet-educatif" onClick={() => setIsMobileMenuOpen(false)}>
                Projet Éducatif
              </MobileLink>
              <MobileLink href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                Contact
              </MobileLink>

              <div className="my-4 border-t border-beige-300" />

              <Link
                href="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mx-auto px-8 py-3.5 rounded-full bg-peach text-white font-bold shadow-warm hover:bg-peach-400 transition-all text-base"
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

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="relative group hover:text-peach transition-colors duration-300 py-2"
    >
      {children}
      <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-0 h-[2px] rounded-full bg-peach group-hover:w-full transition-all duration-300" />
    </Link>
  );
}

function MobileLink({
  href,
  onClick,
  children,
}: {
  href: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="py-3 px-4 rounded-2xl hover:bg-beige/60 transition-colors duration-200 font-serif text-lg"
    >
      {children}
    </Link>
  );
}
