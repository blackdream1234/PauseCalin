"use client";

import {
  Heart,
  Users,
  Stethoscope,
  Apple,
  ShieldCheck,
  HandHeart,
  Baby,
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import ScrollFadeIn from "@/components/home/ScrollFadeIn";
import Accordion from "@/components/ui/Accordion";

export default function ProjetEducatifClient() {
  return (
    <>
      {/* ===== Charte d'accueil ===== */}
      <section className="py-16 bg-beige/40">
        <div className="max-w-[1200px] mx-auto px-5">
          <SectionHeader
            badge="Charte"
            badgeColor="peach"
            title="Notre Charte d'Accueil"
            subtitle="Mixité, inclusion et soutien à la parentalité sous toutes ses formes."
          />

          <div className="max-w-3xl mx-auto">
            <Accordion
              allowMultiple
              items={[
                {
                  title: "Mixité & vivre-ensemble",
                  icon: <Users size={18} className="text-peach" />,
                  content: (
                    <div className="space-y-3">
                      <p>
                        Notre modèle associatif favorise la rencontre entre des familles aux parcours,
                        cultures et configurations diverses. Nous tissons un réseau de liens entre
                        familles, enfants et professionnels à travers projets culturels, ateliers et
                        moments festifs.
                      </p>
                      <p>
                        Le Conseil d&apos;administration, composé majoritairement de parents adhérents,
                        participe activement aux orientations de l&apos;association en collaboration avec
                        l&apos;équipe professionnelle.
                      </p>
                    </div>
                  ),
                },
                {
                  title: "Soutien à la parentalité",
                  icon: <HandHeart size={18} className="text-peach" />,
                  content: (
                    <div className="space-y-3">
                      <p>
                        Les nombreux temps de rencontre (sorties, projets culturels, événements
                        festifs, ateliers) favorisent la participation de chacun et créent des occasions
                        de partage.
                      </p>
                      <p>
                        Nous développons un soutien fondé sur l&apos;écoute, la confiance, la reconnaissance
                        des expériences de chacun et le <strong>respect de toutes les formes de familles</strong>.
                      </p>
                    </div>
                  ),
                },
                {
                  title: "Culture professionnelle",
                  icon: <Heart size={18} className="text-peach" />,
                  content: (
                    <p>
                      Cette démarche inclusive s&apos;appuie sur une culture professionnelle centrée sur la
                      qualité des relations humaines, soutenue par des <strong>formations régulières</strong> autour de la
                      communication bienveillante, de l&apos;accompagnement des émotions et de la coéducation.
                    </p>
                  ),
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* ===== Prévention & Santé ===== */}
      <section className="py-16 bg-cream">
        <div className="max-w-[1200px] mx-auto px-5">
          <SectionHeader
            badge="Santé"
            badgeColor="sage"
            title="Prévention & promotion de la santé"
            subtitle="Une démarche globale visant le bien-être et le développement harmonieux de chaque enfant."
          />

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <ScrollFadeIn>
              <div className="warm-card p-7 h-full">
                <div className="w-12 h-12 rounded-2xl bg-sage-100 flex items-center justify-center mb-4">
                  <Apple size={24} className="text-sage" />
                </div>
                <h3 className="text-lg font-bold text-brown font-serif mb-2">
                  Alimentation saine
                </h3>
                <p className="text-brown-100 text-sm leading-relaxed">
                  Repas majoritairement issus de l&apos;agriculture biologique, produits de saison et
                  circuits de proximité. Découverte d&apos;une alimentation variée et sensibilisation
                  aux goûts et saveurs.
                </p>
              </div>
            </ScrollFadeIn>
            <ScrollFadeIn delay={0.1}>
              <div className="warm-card p-7 h-full">
                <div className="w-12 h-12 rounded-2xl bg-peach-100 flex items-center justify-center mb-4">
                  <Baby size={24} className="text-peach" />
                </div>
                <h3 className="text-lg font-bold text-brown font-serif mb-2">
                  Allaitement accompagné
                </h3>
                <p className="text-brown-100 text-sm leading-relaxed">
                  Nous soutenons les familles qui souhaitent poursuivre l&apos;allaitement en
                  collectivité. Des modalités d&apos;organisation adaptées permettent d&apos;accompagner
                  cette continuité.
                </p>
              </div>
            </ScrollFadeIn>
            <ScrollFadeIn delay={0.15}>
              <div className="warm-card p-7 h-full">
                <div className="w-12 h-12 rounded-2xl bg-coral-100 flex items-center justify-center mb-4">
                  <Stethoscope size={24} className="text-coral" />
                </div>
                <h3 className="text-lg font-bold text-brown font-serif mb-2">
                  Prévention précoce
                </h3>
                <p className="text-brown-100 text-sm leading-relaxed">
                  Observation attentive du développement, repérage des besoins spécifiques,
                  soutien des compétences parentales et orientation vers les ressources
                  adaptées lorsque nécessaire.
                </p>
              </div>
            </ScrollFadeIn>
            <ScrollFadeIn delay={0.2}>
              <div className="warm-card p-7 h-full">
                <div className="w-12 h-12 rounded-2xl bg-mint flex items-center justify-center mb-4">
                  <ShieldCheck size={24} className="text-sage" />
                </div>
                <h3 className="text-lg font-bold text-brown font-serif mb-2">
                  Approche globale
                </h3>
                <p className="text-brown-100 text-sm leading-relaxed">
                  La santé est envisagée dans une approche intégrant les dimensions physiques,
                  affectives, relationnelles et environnementales du développement du
                  jeune enfant.
                </p>
              </div>
            </ScrollFadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
