import { Phone, Mail, MapPin, Clock, Heart, ExternalLink } from "lucide-react";
import Link from "next/link";
import ScrollFadeIn from "@/components/home/ScrollFadeIn";

export default function Footer() {
  return (
    <footer className="bg-beige/80 border-t border-beige-300/50 pt-14 pb-8">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          {/* Column 1: About */}
          <ScrollFadeIn>
            <div className="flex items-center gap-2.5 mb-4 group">
              <div className="w-9 h-9 rounded-xl bg-peach-100 flex items-center justify-center text-peach font-bold font-serif text-base group-hover:scale-110 transition-transform duration-300">
                P
              </div>
              <h3 className="font-bold text-lg text-brown font-serif">
                Pause Câlin
              </h3>
            </div>
            <p className="text-brown-100 text-sm leading-relaxed mb-4">
              Établissement d&apos;accueil du jeune enfant (EAJE). Association
              loi 1901 dédiée au bien-être des tout-petits de 10 semaines à 3
              ans.
            </p>
            <div className="space-y-1.5 text-xs text-brown-100">
              <div className="flex items-center gap-1.5">
                <Heart size={14} className="text-coral" />
                <span>Fait avec amour à Toulouse</span>
              </div>
              <p className="text-brown-100/60">
                SIRET : 392 646 279 00035
              </p>
            </div>
          </ScrollFadeIn>

          {/* Column 2: Nos Structures */}
          <ScrollFadeIn delay={0.08}>
            <h3 className="font-bold text-lg mb-4 text-brown font-serif">
              Nos Structures
            </h3>
            <div className="space-y-4 text-sm text-brown-100">
              <div>
                <p className="font-medium text-brown mb-1">🏠 Petit à Petit</p>
                <p className="text-xs leading-relaxed">
                  22 rue Rembrandt, 31100 Toulouse
                </p>
                <p className="text-xs">Tél : 09 70 99 16 93</p>
                <p className="text-xs text-brown-100/60">
                  Métro Arènes • Bus 14 « La Cépière »
                </p>
              </div>
              <div>
                <p className="font-medium text-brown mb-1">🌟 L&apos;Éveil</p>
                <p className="text-xs leading-relaxed">
                  1 rue du Lot, 31100 Toulouse
                </p>
                <p className="text-xs text-brown-100/60">
                  Métro Bagatelle • Bus 3 « Ronsard »
                </p>
              </div>
            </div>
          </ScrollFadeIn>

          {/* Column 3: Contact */}
          <ScrollFadeIn delay={0.16}>
            <h3 className="font-bold text-lg mb-4 text-brown font-serif">
              Contact
            </h3>
            <div className="space-y-3 text-sm text-brown-100">
              <a href="tel:0952119694" className="flex items-center gap-3 group w-fit">
                <div className="w-8 h-8 rounded-lg bg-sage-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Phone size={15} className="text-sage" />
                </div>
                <span className="group-hover:text-peach transition-colors">
                  09 52 11 96 94
                </span>
              </a>
              <a href="mailto:Asso.pausecalin@free.fr" className="flex items-center gap-3 group w-fit">
                <div className="w-8 h-8 rounded-lg bg-peach-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Mail size={15} className="text-peach" />
                </div>
                <span className="group-hover:text-peach transition-colors">
                  Asso.pausecalin@free.fr
                </span>
              </a>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-coral-100 flex items-center justify-center">
                  <MapPin size={15} className="text-coral" />
                </div>
                <span>31100 Toulouse</span>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 mt-4 text-xs font-medium text-peach hover:text-peach-400 transition-colors"
            >
              Page contact complète
              <ExternalLink size={12} />
            </Link>
          </ScrollFadeIn>

          {/* Column 4: Horaires */}
          <ScrollFadeIn delay={0.24}>
            <h3 className="font-bold text-lg mb-4 text-brown font-serif">
              Horaires
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-brown-100">
                <div className="w-8 h-8 rounded-lg bg-mint flex items-center justify-center">
                  <Clock size={15} className="text-sage" />
                </div>
                <div>
                  <p className="font-medium text-brown">Lundi – Vendredi</p>
                  <p className="font-bold text-peach text-base">08h00 – 18h30</p>
                </div>
              </div>
              <div className="mt-3 p-3 rounded-xl bg-white/60 border border-beige-300/40 text-xs text-brown-100">
                <p className="font-medium mb-1">Fermetures annuelles :</p>
                <ul className="space-y-0.5">
                  <li>• Août (3 semaines)</li>
                  <li>• Noël (10 jours)</li>
                  <li>• Pâques (1 semaine)</li>
                </ul>
              </div>
            </div>
          </ScrollFadeIn>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-beige-300/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-brown-100">
          <span>
            © {new Date().getFullYear()} Pause Câlin – Tous droits réservés.
          </span>
          <span>Association loi 1901 – Crèche agréée CAF</span>
        </div>
      </div>
    </footer>
  );
}
