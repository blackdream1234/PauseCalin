import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Bus,
  Baby,
  ArrowRight,
  Navigation,
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import ScrollFadeIn from "@/components/home/ScrollFadeIn";
import AmbientBlobs from "@/components/ui/AmbientBlobs";
import RotatingText from "@/components/ui/RotatingText";
import HeroPhotoStrip from "@/components/ui/HeroPhotoStrip";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact – Crèche Pause Câlin | Toulouse",
  description:
    "Contactez la crèche Pause Câlin à Toulouse. Deux structures : Petit à Petit (22 rue Rembrandt) et L'Éveil (1 rue du Lot). Horaires, adresses, téléphone et accès transport.",
};

const CONTACT_ROTATING_PHRASES = [
  "Les places sont limitées — n'hésitez pas à nous contacter.",
  "Une visite ? Un appel ? Nous sommes là pour vous.",
  "Chaque question mérite une réponse chaleureuse.",
  "Venez rencontrer notre équipe quand vous voulez.",
];

const CONTACT_STRIP_IMAGES = [
  "/images/locaux-pap/EXT_PAP_2.jpg",
  "/images/locaux-leveil/EXT_LEVEIL_3.jpg",
  "/images/locaux-pap/INT_PAP_9.jpg",
];

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      {/* ===== Hero ===== */}
      <section className="relative pt-28 pb-16 bg-cream overflow-hidden">
        <AmbientBlobs colorTop="bg-coral-100/50" colorBottom="bg-peach-100/50" />

        <div className="max-w-[1200px] mx-auto px-5 relative z-10">
          <ScrollFadeIn>
            <div className="text-center">
              <span className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-coral-100/80 border border-coral-200/60 text-coral font-medium text-sm">
                <Mail size={16} />
                Nous contacter
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold mb-4 text-brown leading-[1.15] tracking-tight font-serif">
                Contactez-nous
              </h1>
              <p className="text-lg text-brown-100 max-w-2xl mx-auto leading-relaxed">
                Deux structures chaleureuses et sécurisées en bordure de Rocade à Toulouse.{" "}
                <RotatingText
                  words={CONTACT_ROTATING_PHRASES}
                  className="font-medium text-brown"
                />
              </p>
            </div>
          </ScrollFadeIn>
          <ScrollFadeIn delay={0.1}>
            <HeroPhotoStrip
              images={CONTACT_STRIP_IMAGES}
              alt="Locaux de la crèche Pause Câlin à Toulouse"
              className="mt-10"
            />
          </ScrollFadeIn>
        </div>
      </section>

      {/* ===== Contact General ===== */}
      <section className="py-16 bg-beige/40">
        <div className="max-w-[1200px] mx-auto px-5">
          <SectionHeader
            badge="Association"
            badgeColor="peach"
            title="Association Pause Câlin"
            subtitle="22 rue Rembrandt, 31100 Toulouse"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-3xl mx-auto">
            <ScrollFadeIn>
              <a
                href="tel:0952119694"
                className="warm-card p-6 text-center group block"
              >
                <div className="w-14 h-14 mx-auto rounded-2xl bg-sage-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Phone size={24} className="text-sage" />
                </div>
                <h3 className="font-bold text-brown font-serif mb-1">Téléphone</h3>
                <p className="text-peach font-bold text-lg">09 52 11 96 94</p>
              </a>
            </ScrollFadeIn>
            <ScrollFadeIn delay={0.08}>
              <a
                href="mailto:Asso.pausecalin@free.fr"
                className="warm-card p-6 text-center group block"
              >
                <div className="w-14 h-14 mx-auto rounded-2xl bg-peach-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Mail size={24} className="text-peach" />
                </div>
                <h3 className="font-bold text-brown font-serif mb-1">E-mail</h3>
                <p className="text-peach font-medium text-sm break-all">
                  Asso.pausecalin@free.fr
                </p>
              </a>
            </ScrollFadeIn>
            <ScrollFadeIn delay={0.16}>
              <div className="warm-card p-6 text-center group sm:col-span-2 lg:col-span-1">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-coral-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Clock size={24} className="text-coral" />
                </div>
                <h3 className="font-bold text-brown font-serif mb-1">Horaires</h3>
                <p className="text-brown-100 text-sm font-medium">Lundi – Vendredi</p>
                <p className="text-peach font-bold text-lg">8h00 – 18h30</p>
              </div>
            </ScrollFadeIn>
          </div>

          <ScrollFadeIn delay={0.2}>
            <div className="mt-8 p-5 rounded-2xl bg-white/60 border border-beige-300/40 text-sm text-brown-100 max-w-3xl mx-auto text-center">
              <p className="font-medium text-brown mb-2">Fermetures annuelles :</p>
              <p>3 semaines en août • 10 jours à Noël • 1 semaine à Pâques</p>
              <p className="text-xs mt-2 text-brown-100/60">
                4 journées pédagogiques par an (dates communiquées en début d&apos;année)
              </p>
            </div>
          </ScrollFadeIn>
        </div>
      </section>

      {/* ===== Nos deux structures ===== */}
      <section className="py-16 bg-cream">
        <div className="max-w-[1200px] mx-auto px-5">
          <SectionHeader
            badge="Nos lieux"
            badgeColor="sage"
            title="Nos deux structures"
            subtitle="Situées en bordure de Rocade, accessibles en métro et bus."
          />

          <div className="grid md:grid-cols-2 gap-8">
            {/* Petit à Petit */}
            <ScrollFadeIn>
              <div className="warm-card overflow-hidden h-full flex flex-col">
                <div className="p-7 flex-1">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-peach-100 flex items-center justify-center">
                      <Baby size={22} className="text-peach" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-brown font-serif">
                        Petit à Petit
                      </h3>
                      <p className="text-xs text-brown-100">Multi-accueil • 24 places</p>
                    </div>
                  </div>

                  <div className="space-y-3 text-sm text-brown-100">
                    <div className="flex items-start gap-2.5">
                      <MapPin size={16} className="text-peach shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-brown">22 rue Rembrandt</p>
                        <p>31100 Toulouse</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone size={16} className="text-peach shrink-0" />
                      <a href="tel:0970991693" className="hover:text-peach transition-colors font-medium">
                        09 70 99 16 93
                      </a>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Bus size={16} className="text-peach shrink-0 mt-0.5" />
                      <div>
                        <p>Métro <strong>Arènes</strong></p>
                        <p>Bus 14 arrêt <strong>« La Cépière »</strong></p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Navigation size={16} className="text-peach shrink-0 mt-0.5" />
                      <p>À côté de l&apos;Hippodrome de Toulouse</p>
                    </div>
                  </div>
                </div>

                {/* Map */}
                <div className="h-52 bg-beige-100 border-t border-beige-300/40">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2889.1!2d1.3977!3d43.5976!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12aebb7dd75a5cf1%3A0x8e8e5e5e5e5e5e5e!2s22+Rue+Rembrandt%2C+31100+Toulouse!5e0!3m2!1sfr!2sfr!4v1"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Localisation Petit à Petit"
                    className="grayscale hover:grayscale-0 transition-all duration-500"
                  />
                </div>
              </div>
            </ScrollFadeIn>

            {/* L'Éveil */}
            <ScrollFadeIn delay={0.1}>
              <div className="warm-card overflow-hidden h-full flex flex-col">
                <div className="p-7 flex-1">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-sage-100 flex items-center justify-center">
                      <Baby size={22} className="text-sage" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-brown font-serif">
                        L&apos;Éveil
                      </h3>
                      <p className="text-xs text-brown-100">Multi-accueil</p>
                    </div>
                  </div>

                  <div className="space-y-3 text-sm text-brown-100">
                    <div className="flex items-start gap-2.5">
                      <MapPin size={16} className="text-sage shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-brown">1 rue du Lot</p>
                        <p>31100 Toulouse</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone size={16} className="text-sage shrink-0" />
                      <a href="tel:0952119694" className="hover:text-sage transition-colors font-medium">
                        09 52 11 96 94
                      </a>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Bus size={16} className="text-sage shrink-0 mt-0.5" />
                      <div>
                        <p>Métro <strong>Bagatelle</strong></p>
                        <p>Bus 3 arrêt <strong>« Ronsard »</strong></p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Map */}
                <div className="h-52 bg-beige-100 border-t border-beige-300/40">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2889.1!2d1.3877!3d43.5876!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12aebb7dd75a5cf1%3A0x9f9f9f9f9f9f9f9f!2s1+Rue+du+Lot%2C+31100+Toulouse!5e0!3m2!1sfr!2sfr!4v1"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Localisation L'Éveil"
                    className="grayscale hover:grayscale-0 transition-all duration-500"
                  />
                </div>
              </div>
            </ScrollFadeIn>
          </div>
        </div>
      </section>

      {/* ===== Accessibility Note ===== */}
      <section className="py-16 bg-beige/40">
        <div className="max-w-[1200px] mx-auto px-5">
          <ScrollFadeIn>
            <div className="relative rounded-3xl overflow-hidden shadow-warm-xl">
              <div className="absolute inset-0 bg-gradient-to-br from-peach-100 via-cream to-mint" />
              <div className="absolute top-[-40px] right-[-40px] w-48 h-48 bg-peach/20 rounded-full blur-[60px]" />
              <div className="absolute bottom-[-40px] left-[-40px] w-48 h-48 bg-sage/20 rounded-full blur-[60px]" />

              <div className="relative z-10 px-8 py-14 md:px-16 md:py-16 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-brown font-serif">
                  Prêt à nous rencontrer ?
                </h2>
                <p className="text-brown-100 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
                  Les places sont limitées. Contactez-nous pour planifier une visite
                  ou obtenir des informations sur l&apos;inscription.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <a
                    href="mailto:Asso.pausecalin@free.fr"
                    className="group inline-flex items-center gap-2 px-8 py-4 bg-peach text-white font-bold rounded-full shadow-warm-lg hover:bg-peach-400 hover:shadow-warm-xl transition-all duration-300 text-lg"
                  >
                    Envoyer un e-mail
                    <ArrowRight
                      className="group-hover:translate-x-1 transition-transform"
                      size={20}
                    />
                  </a>
                  <a
                    href="tel:0952119694"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-white text-brown font-bold rounded-full shadow-card hover:shadow-card-hover transition-all duration-300 text-lg border border-beige-300/80"
                  >
                    <Phone size={18} />
                    09 52 11 96 94
                  </a>
                </div>
              </div>
            </div>
          </ScrollFadeIn>
        </div>
      </section>
    </div>
  );
}
