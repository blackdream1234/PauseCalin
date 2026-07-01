import {
  Heart,
  Users,
  Eye,
  ShieldCheck,
  Sparkles,
  BookOpen,
  HandHeart,
  Scale,
  Baby,
  Leaf,
  ArrowRight,
  Apple,
  Stethoscope,
} from "lucide-react";
import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";
import ScrollFadeIn from "@/components/home/ScrollFadeIn";
import AmbientBlobs from "@/components/ui/AmbientBlobs";
import RotatingText from "@/components/ui/RotatingText";
import HeroPhotoStrip from "@/components/ui/HeroPhotoStrip";
import ProjetEducatifClient from "./ProjetEducatifClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projet Éducatif – Crèche Pause Câlin | Toulouse",
  description:
    "Découvrez le projet éducatif de Pause Câlin : coéducation, inclusion, autonomie, égalité, accueil bienveillant et prévention santé pour les tout-petits à Toulouse.",
};

const PROJET_ROTATING_PHRASES = [
  "Porteuse de son histoire, de ses besoins, de son rythme.",
  "Écoutée, respectée, accompagnée avec douceur.",
  "Actrice de ses découvertes, jour après jour.",
  "Grandir entourée de confiance et de bienveillance.",
];

const PROJET_STRIP_IMAGES = [
  "/images/locaux-leveil/INT_LEVEIL_10.jpg",
  "/images/locaux-pap/INT_PAP_7.jpg",
  "/images/locaux-leveil/EXT_LEVEIL_2.jpg",
];

export default function ProjetEducatifPage() {
  return (
    <div className="flex flex-col">
      {/* ===== Hero ===== */}
      <section className="relative pt-28 pb-16 bg-cream overflow-hidden">
        <AmbientBlobs colorTop="bg-sage-100/50" colorBottom="bg-coral-100/50" mirror />

        <div className="max-w-[1200px] mx-auto px-5 relative z-10">
          <ScrollFadeIn>
            <div className="text-center">
              <span className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-sage-100/80 border border-sage-200/60 text-sage-400 font-medium text-sm">
                <BookOpen size={16} />
                Notre pédagogie
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold mb-4 text-brown leading-[1.15] tracking-tight font-serif">
                Notre Projet Éducatif
              </h1>
              <p className="text-lg text-brown-100 max-w-2xl mx-auto leading-relaxed">
                L&apos;enfant est reconnu comme une personne à part entière.{" "}
                <RotatingText
                  words={PROJET_ROTATING_PHRASES}
                  className="font-medium text-brown"
                />
              </p>
            </div>
          </ScrollFadeIn>
          <ScrollFadeIn delay={0.1}>
            <HeroPhotoStrip
              images={PROJET_STRIP_IMAGES}
              alt="Enfants et locaux de la crèche Pause Câlin à Toulouse"
              className="mt-10"
            />
          </ScrollFadeIn>
        </div>
      </section>

      {/* ===== Valeurs fondamentales ===== */}
      <section className="py-16 bg-beige/40">
        <div className="max-w-[1200px] mx-auto px-5">
          <SectionHeader
            badge="Nos valeurs"
            badgeColor="peach"
            title="Un projet centré sur l'enfant"
            subtitle="Coéducation, inclusion et respect de chacun au cœur de notre approche."
          />

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: HandHeart,
                title: "Coéducation",
                desc: "Une relation de confiance entre parents et professionnels. L'accueil de l'enfant ne peut être dissocié de l'accompagnement de sa famille.",
                bg: "bg-peach-100",
                iconColor: "text-peach",
                border: "border-peach-200",
              },
              {
                icon: Heart,
                title: "Bien-être & sécurité",
                desc: "Favoriser le bien-être, la sécurité affective, le développement et l'épanouissement dans un environnement accueillant et stimulant.",
                bg: "bg-sage-100",
                iconColor: "text-sage",
                border: "border-sage-200",
              },
              {
                icon: Users,
                title: "Inclusion & diversité",
                desc: "Ouverte à toutes les familles, l'association défend des valeurs d'inclusion, de respect de la diversité et de solidarité.",
                bg: "bg-coral-100",
                iconColor: "text-coral",
                border: "border-coral-200",
              },
            ].map((val, idx) => (
              <ScrollFadeIn key={idx} delay={idx * 0.1}>
                <div className={`warm-card p-7 h-full border-t-4 ${val.border}`}>
                  <div
                    className={`w-14 h-14 rounded-2xl ${val.bg} flex items-center justify-center mb-5`}
                  >
                    <val.icon size={26} className={val.iconColor} />
                  </div>
                  <h3 className="text-xl font-bold text-brown mb-3 font-serif">
                    {val.title}
                  </h3>
                  <p className="text-brown-100 text-sm leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              </ScrollFadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Axes éducatifs ===== */}
      <section className="py-16 bg-cream">
        <div className="max-w-[1200px] mx-auto px-5">
          <SectionHeader
            badge="Nos actions"
            badgeColor="sage"
            title="Nos axes éducatifs"
            subtitle="Des actions concrètes au quotidien pour accompagner chaque enfant."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: Sparkles,
                title: "Autonomie",
                desc: "Encourager l'enfant à explorer et découvrir par lui-même dans un cadre sécurisé.",
              },
              {
                icon: Users,
                title: "Socialisation",
                desc: "Apprendre à vivre ensemble, partager et communiquer au quotidien.",
              },
              {
                icon: Eye,
                title: "Éveil sensoriel",
                desc: "Musique, peinture, nature, motricité — stimuler tous les sens.",
              },
              {
                icon: BookOpen,
                title: "Échanges parents-pros",
                desc: "Transmissions, cahier de vie, arrivées échelonnées et transparence.",
              },
              {
                icon: Apple,
                title: "Alimentation",
                desc: "Diversification accompagnée, régimes spécifiques, allaitement possible en crèche.",
              },
              {
                icon: Leaf,
                title: "Sorties & culture",
                desc: "Bibliothèque, ludothèque, spectacles, musées, fêtes tout au long de l'année.",
              },
            ].map((item, idx) => (
              <ScrollFadeIn key={idx} delay={idx * 0.06}>
                <div className="warm-card p-6 h-full group">
                  <div className="w-10 h-10 rounded-xl bg-sage-100 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                    <item.icon size={20} className="text-sage" />
                  </div>
                  <h4 className="font-bold text-brown font-serif text-sm mb-1.5">
                    {item.title}
                  </h4>
                  <p className="text-brown-100 text-xs leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </ScrollFadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Égalité & Inclusion ===== */}
      <section className="py-16 bg-beige/40">
        <div className="max-w-[1200px] mx-auto px-5">
          <SectionHeader
            badge="Égalité"
            badgeColor="coral"
            title="Égalité & lutte contre les stéréotypes"
            subtitle="Chaque enfant explore librement ses centres d'intérêt sans être limité par des attentes liées au genre."
          />

          <div className="grid md:grid-cols-2 gap-6">
            <ScrollFadeIn>
              <div className="warm-card p-7 h-full border-t-4 border-coral-200">
                <div className="w-12 h-12 rounded-2xl bg-coral-100 flex items-center justify-center mb-4">
                  <Scale size={24} className="text-coral" />
                </div>
                <h3 className="text-lg font-bold text-brown font-serif mb-3">
                  Jeux sans distinction
                </h3>
                <p className="text-brown-100 text-sm leading-relaxed">
                  Tous les espaces, le matériel et les propositions de jeux sont accessibles à tous.
                  Jeux symboliques, activités motrices, constructions, déguisements ou jeux d&apos;imitation
                  sont proposés sans distinction.
                </p>
              </div>
            </ScrollFadeIn>
            <ScrollFadeIn delay={0.1}>
              <div className="warm-card p-7 h-full border-t-4 border-sage-200">
                <div className="w-12 h-12 rounded-2xl bg-sage-100 flex items-center justify-center mb-4">
                  <Sparkles size={24} className="text-sage" />
                </div>
                <h3 className="text-lg font-bold text-brown font-serif mb-3">
                  Valorisation individuelle
                </h3>
                <p className="text-brown-100 text-sm leading-relaxed">
                  L&apos;équipe valorise les efforts, initiatives, créativité et compétences de chaque enfant,
                  indépendamment de son sexe. Cette vigilance soutient l&apos;estime de soi dans le
                  respect de l&apos;individualité.
                </p>
              </div>
            </ScrollFadeIn>
          </div>
        </div>
      </section>

      {/* ===== Accueil Inclusif ===== */}
      <section className="py-16 bg-cream">
        <div className="max-w-[1200px] mx-auto px-5">
          <SectionHeader
            badge="Inclusion"
            badgeColor="mint"
            title="Un accueil inclusif"
            subtitle="Chaque enfant trouve sa place au sein du collectif, quelles que soient ses particularités."
          />

          <ScrollFadeIn>
            <div className="warm-card p-7 max-w-3xl mx-auto">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-mint flex items-center justify-center shrink-0">
                  <ShieldCheck size={24} className="text-sage" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-brown font-serif mb-2">
                    Partenariats & adaptation
                  </h3>
                  <p className="text-brown-100 text-sm leading-relaxed mb-3">
                    Notre équipe s&apos;appuie sur la <strong>référente RSAI</strong> et développe des partenariats
                    avec le CAMSP, les structures médico-sociales, les professionnels paramédicaux
                    et les associations spécialisées.
                  </p>
                  <p className="text-brown-100 text-sm leading-relaxed">
                    Chaque situation fait l&apos;objet d&apos;une réflexion concertée avec la famille pour
                    identifier les besoins, adapter les modalités d&apos;accueil et mettre en place les
                    aménagements favorisant la participation de l&apos;enfant à la vie de la crèche.
                  </p>
                </div>
              </div>
            </div>
          </ScrollFadeIn>
        </div>
      </section>

      {/* ===== Client: Charte & Santé (Accordion) ===== */}
      <ProjetEducatifClient />

      {/* ===== CTA ===== */}
      <section className="py-16 bg-cream">
        <div className="max-w-[1200px] mx-auto px-5">
          <ScrollFadeIn>
            <div className="relative rounded-3xl overflow-hidden shadow-warm-xl">
              <div className="absolute inset-0 bg-gradient-to-br from-sage-100 via-cream to-peach-100" />
              <div className="absolute top-[-40px] left-[-40px] w-48 h-48 bg-sage/20 rounded-full blur-[60px]" />
              <div className="absolute bottom-[-40px] right-[-40px] w-48 h-48 bg-peach/20 rounded-full blur-[60px]" />

              <div className="relative z-10 px-8 py-14 md:px-16 md:py-16 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-brown font-serif">
                  Découvrez nos espaces
                </h2>
                <p className="text-brown-100 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
                  Visitez notre crèche Petit à Petit et rencontrez notre équipe
                  pour découvrir notre approche pédagogique en action.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Link
                    href="/petit-a-petit"
                    className="group inline-flex items-center gap-2 px-8 py-4 bg-sage text-white font-bold rounded-full shadow-warm-lg hover:bg-sage-400 hover:shadow-warm-xl transition-all duration-300 text-lg"
                  >
                    Petit à Petit
                    <ArrowRight
                      className="group-hover:translate-x-1 transition-transform"
                      size={20}
                    />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-white text-brown font-bold rounded-full shadow-card hover:shadow-card-hover transition-all duration-300 text-lg border border-beige-300/80"
                  >
                    Nous contacter
                  </Link>
                </div>
              </div>
            </div>
          </ScrollFadeIn>
        </div>
      </section>
    </div>
  );
}
