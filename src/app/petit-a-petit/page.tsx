import {
  MapPin,
  Phone,
  Users,
  Baby,
  TreePine,
  Apple,
  ShieldCheck,
  Heart,
  Sparkles,
  Music,
  HandHeart,
  BookOpen,
  GraduationCap,
  Leaf,
  Recycle,
  Droplets,
  Sun,
  Clock,
  Bus,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";
import ScrollFadeIn from "@/components/home/ScrollFadeIn";
import AmbientBlobs from "@/components/ui/AmbientBlobs";
import RotatingText from "@/components/ui/RotatingText";
import HeroPhotoStrip from "@/components/ui/HeroPhotoStrip";
import PetitAPetitClient from "./PetitAPetitClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Petit à Petit – Crèche Pause Câlin | 22 rue Rembrandt, Toulouse",
  description:
    "Découvrez notre crèche Petit à Petit à Toulouse : 24 places, équipe qualifiée, projet éducatif, ateliers parents-enfants et alimentation bio. Accueil de 10 semaines à 3 ans.",
};

const PAP_ROTATING_PHRASES = [
  "où chaque enfant grandit en confiance, étape par étape.",
  "où chaque sourire compte, chaque jour.",
  "où l'on apprend à marcher, puis à s'envoler.",
  "où bébé explore le monde à son rythme.",
];

const PAP_STRIP_IMAGES = [
  "/images/locaux-pap/EXT_PAP_1.jpg",
  "/images/locaux-pap/INT_PAP_8.jpg",
  "/images/locaux-pap/INT_PAP_12.jpg",
];

export default function PetitAPetitPage() {
  return (
    <div className="flex flex-col">
      {/* ===== Hero ===== */}
      <section className="relative pt-28 pb-16 bg-cream overflow-hidden">
        <AmbientBlobs colorTop="bg-peach-100/50" colorBottom="bg-sage-100/50" />

        <div className="max-w-[1200px] mx-auto px-5 relative z-10">
          <ScrollFadeIn>
            <div className="text-center">
              <span className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-peach-100/80 border border-peach-200/60 text-peach-400 font-medium text-sm">
                <Baby size={16} />
                Multi-Accueil Associatif
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold mb-4 text-brown leading-[1.15] tracking-tight font-serif">
                Petit à Petit
              </h1>
              <p className="text-lg text-brown-100 max-w-2xl mx-auto leading-relaxed mb-8">
                Un multi-accueil associatif de 24 places,{" "}
                <RotatingText
                  words={PAP_ROTATING_PHRASES}
                  className="font-medium text-brown"
                />
              </p>

              {/* Info chips */}
              <div className="flex flex-wrap justify-center gap-3 mb-6">
                <InfoChip icon={<MapPin size={14} />} text="22 rue Rembrandt, 31100 Toulouse" />
                <InfoChip icon={<Phone size={14} />} text="09 70 99 16 93" />
                <InfoChip icon={<Users size={14} />} text="24 places" />
                <InfoChip icon={<Bus size={14} />} text="Métro Arènes • Bus 14" />
              </div>
            </div>
          </ScrollFadeIn>
          <ScrollFadeIn delay={0.1}>
            <HeroPhotoStrip
              images={PAP_STRIP_IMAGES}
              alt="Locaux de la crèche Petit à Petit à Toulouse"
              className="mt-4"
            />
          </ScrollFadeIn>
        </div>
      </section>

      {/* ===== Espaces de vie ===== */}
      <section className="py-16 bg-beige/40">
        <div className="max-w-[1200px] mx-auto px-5">
          <SectionHeader
            badge="Nos espaces"
            badgeColor="sage"
            title="Deux espaces adaptés"
            subtitle="La crèche propose deux espaces de vie aménagés selon l'âge et les besoins des enfants."
          />

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <ScrollFadeIn>
              <div className="warm-card p-7 h-full">
                <div className="w-12 h-12 rounded-2xl bg-peach-100 flex items-center justify-center mb-4">
                  <Baby size={24} className="text-peach" />
                </div>
                <h3 className="text-xl font-bold text-brown font-serif mb-2">
                  Espace Moyens
                </h3>
                <p className="text-brown-100 text-sm leading-relaxed">
                  Pour les enfants de <strong>7/8 mois à 2 ans</strong>. Un environnement
                  sécurisé et stimulant adapté à leurs premiers pas et découvertes.
                </p>
              </div>
            </ScrollFadeIn>
            <ScrollFadeIn delay={0.1}>
              <div className="warm-card p-7 h-full">
                <div className="w-12 h-12 rounded-2xl bg-sage-100 flex items-center justify-center mb-4">
                  <Sparkles size={24} className="text-sage" />
                </div>
                <h3 className="text-xl font-bold text-brown font-serif mb-2">
                  Espace Grands
                </h3>
                <p className="text-brown-100 text-sm leading-relaxed">
                  Pour les enfants de <strong>2 à 3 ans</strong>. Un espace favorisant
                  l&apos;autonomie, la socialisation et la préparation à l&apos;école maternelle.
                </p>
              </div>
            </ScrollFadeIn>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <ScrollFadeIn delay={0.15}>
              <div className="warm-card p-7 h-full border-t-4 border-sage-200">
                <div className="w-12 h-12 rounded-2xl bg-mint flex items-center justify-center mb-4">
                  <TreePine size={24} className="text-sage" />
                </div>
                <h3 className="text-lg font-bold text-brown font-serif mb-2">
                  Jardin aménagé
                </h3>
                <p className="text-brown-100 text-sm leading-relaxed">
                  La crèche bénéficie d&apos;un jardin aménagé et sécurisé où les enfants
                  sortent régulièrement. Un potager permet d&apos;éveiller les enfants à la
                  culture de fruits et légumes.
                </p>
              </div>
            </ScrollFadeIn>
            <ScrollFadeIn delay={0.2}>
              <div className="warm-card p-7 h-full border-t-4 border-peach-200">
                <div className="w-12 h-12 rounded-2xl bg-peach-100 flex items-center justify-center mb-4">
                  <Apple size={24} className="text-peach" />
                </div>
                <h3 className="text-lg font-bold text-brown font-serif mb-2">
                  Alimentation Bio
                </h3>
                <p className="text-brown-100 text-sm leading-relaxed">
                  Les repas sont assurés par <strong>Petibio</strong>, un traiteur bio qui fournit
                  des repas biologiques, variés et équilibrés, privilégiant les circuits courts
                  et les produits de saison.
                </p>
              </div>
            </ScrollFadeIn>
          </div>
        </div>
      </section>

      {/* ===== Équipe ===== */}
      <section className="py-16 bg-cream">
        <div className="max-w-[1200px] mx-auto px-5">
          <SectionHeader
            badge="Notre équipe"
            badgeColor="peach"
            title="Une équipe pluridisciplinaire"
            subtitle="Des professionnels qualifiés et engagés, attentifs au bien-être et au développement de chaque enfant."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: GraduationCap,
                title: "Direction",
                desc: "Une éducatrice de jeunes enfants (EJE) à temps plein, accompagnée d'une directrice adjointe EJE.",
                bg: "bg-peach-100",
                iconColor: "text-peach",
              },
              {
                icon: Heart,
                title: "2 Éducatrices (EJE)",
                desc: "Garantes du projet pédagogique, elles assurent l'éveil et l'épanouissement des enfants.",
                bg: "bg-sage-100",
                iconColor: "text-sage",
              },
              {
                icon: ShieldCheck,
                title: "3 Auxiliaires de puériculture",
                desc: "Accompagnement du bien-être physique et psychique, référentes des soins d'hygiène.",
                bg: "bg-coral-100",
                iconColor: "text-coral",
              },
              {
                icon: Users,
                title: "3 Titulaires CAP AEPE",
                desc: "Professionnels travaillant conjointement avec l'équipe pour assurer le bien-être des enfants.",
                bg: "bg-mint",
                iconColor: "text-sage-400",
              },
              {
                icon: Sparkles,
                title: "Agent polyvalent",
                desc: "Entretien des locaux et mise en réchauffe des repas pour garantir un environnement sain.",
                bg: "bg-peach-100",
                iconColor: "text-peach",
              },
              {
                icon: ShieldCheck,
                title: "Infirmière RSAI",
                desc: "Référente Santé et Accueil Inclusif. Accompagne l'équipe et les familles sur les questions de santé et de prévention.",
                bg: "bg-sage-100",
                iconColor: "text-sage",
              },
            ].map((member, idx) => (
              <ScrollFadeIn key={idx} delay={idx * 0.06}>
                <div className="warm-card p-6 h-full group">
                  <div
                    className={`w-12 h-12 rounded-2xl ${member.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <member.icon size={22} className={member.iconColor} />
                  </div>
                  <h4 className="font-bold text-brown font-serif text-base mb-2">
                    {member.title}
                  </h4>
                  <p className="text-brown-100 text-sm leading-relaxed">
                    {member.desc}
                  </p>
                </div>
              </ScrollFadeIn>
            ))}
          </div>

          <ScrollFadeIn delay={0.2}>
            <div className="mt-8 p-5 rounded-2xl bg-beige-100 border border-beige-300/40 text-sm text-brown-100 leading-relaxed">
              <p>
                <strong className="text-brown">Formation continue :</strong> L&apos;association propose chaque
                année des formations autour de la communication gestuelle, du portage, de l&apos;inclusion,
                du développement psychomoteur, et des gestes de premiers secours. Quatre journées
                pédagogiques sont organisées annuellement.
              </p>
            </div>
          </ScrollFadeIn>
        </div>
      </section>

      {/* ===== Client Sections (Accordion, Timeline) ===== */}
      <PetitAPetitClient />

      {/* ===== Ateliers Parents-Enfants ===== */}
      <section className="py-16 bg-cream">
        <div className="max-w-[1200px] mx-auto px-5">
          <SectionHeader
            badge="Ateliers"
            badgeColor="coral"
            title="Ateliers Parents-Enfants"
            subtitle="Des moments d'échanges et de complicité à travers différents domaines."
          />

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: HandHeart,
                title: "Yoga",
                desc: "Renforcer le lien parent/enfant en partageant un moment calme et serein. Un outil à réinvestir lors des temps compliqués à la maison.",
                bg: "bg-sage-100",
                iconColor: "text-sage",
                border: "border-sage-200",
              },
              {
                icon: BookOpen,
                title: "Signes2mains",
                desc: "Un outil de communication qui permet à l'enfant de s'exprimer et d'être compris des adultes avant la maturité du langage oral.",
                bg: "bg-peach-100",
                iconColor: "text-peach",
                border: "border-peach-200",
              },
              {
                icon: Music,
                title: "Éveil musical",
                desc: "Une animation autour de chansons, comptines et instruments. Une « Pause Câlin » en musique qui développe la complicité et le plaisir.",
                bg: "bg-coral-100",
                iconColor: "text-coral",
                border: "border-coral-200",
              },
            ].map((workshop, idx) => (
              <ScrollFadeIn key={idx} delay={idx * 0.1}>
                <div className={`warm-card p-7 h-full border-t-4 ${workshop.border}`}>
                  <div
                    className={`w-14 h-14 rounded-2xl ${workshop.bg} flex items-center justify-center mb-5`}
                  >
                    <workshop.icon size={26} className={workshop.iconColor} />
                  </div>
                  <h3 className="text-xl font-bold text-brown mb-3 font-serif">
                    {workshop.title}
                  </h3>
                  <p className="text-brown-100 text-sm leading-relaxed">
                    {workshop.desc}
                  </p>
                </div>
              </ScrollFadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Développement Durable ===== */}
      <section className="py-16 bg-beige/40">
        <div className="max-w-[1200px] mx-auto px-5">
          <SectionHeader
            badge="Éco-responsable"
            badgeColor="sage"
            title="Développement Durable"
            subtitle="Réduire notre impact sur la planète avec des actions concrètes au quotidien."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: Apple,
                title: "Alimentation bio",
                desc: "Traiteur biologique, circuits courts, de saison. Assiettes en verre, gobelets réutilisables.",
              },
              {
                icon: Recycle,
                title: "Recyclage & réemploi",
                desc: "Jouets de seconde main, ateliers de bricolage et couture, activités à base de recyclage.",
              },
              {
                icon: Leaf,
                title: "Produits écologiques",
                desc: "Produits d'entretien écologiques, couches sans perturbateurs endocriniens, cotons au lieu de lingettes.",
              },
              {
                icon: Droplets,
                title: "Économie des ressources",
                desc: "Luminaires avec détecteurs, vigilance sur l'eau et l'électricité, récupérateur d'eau pour le potager.",
              },
              {
                icon: Sun,
                title: "Activités nature",
                desc: "Colle, craie et peinture faites maison. Peintures de galets, activités nature et jardinage.",
              },
              {
                icon: Heart,
                title: "Solidarité",
                desc: "Récupération de dons de vêtements pour les familles, prolongation de la durée de vie des objets.",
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

      {/* ===== Ouverture & Localisation ===== */}
      <section className="py-16 bg-cream">
        <div className="max-w-[1200px] mx-auto px-5">
          <SectionHeader
            badge="Ouverture"
            badgeColor="peach"
            title="Ouverture sur l'environnement"
            subtitle="Petit à Petit est situé à côté de l'Hippodrome de Toulouse."
          />

          <ScrollFadeIn>
            <div className="warm-card p-7">
              <p className="text-brown-100 text-sm leading-relaxed mb-4">
                L&apos;ouverture vers l&apos;extérieur fait partie intégrante du projet d&apos;établissement.
                Tout au long de l&apos;année, les enfants participent à des sorties : <strong>bibliothèque,
                ludothèque, Quai des Savoirs, spectacles, musées, marché</strong> et événements du territoire.
              </p>
              <p className="text-brown-100 text-sm leading-relaxed mb-4">
                L&apos;équipe s&apos;inscrit dans la dynamique du territoire en participant aux rencontres des
                acteurs locaux et en développant des partenariats (l&apos;Enfanfare, le CAMSP,
                Paul Dottin…) pour favoriser l&apos;accueil inclusif de tous les enfants.
              </p>
              <p className="text-brown-100 text-sm leading-relaxed">
                Les familles sont régulièrement associées à ces temps de découverte et peuvent
                accompagner l&apos;équipe lors de certaines sorties.
              </p>
            </div>
          </ScrollFadeIn>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-16 bg-beige/40">
        <div className="max-w-[1200px] mx-auto px-5">
          <ScrollFadeIn>
            <div className="relative rounded-3xl overflow-hidden shadow-warm-xl">
              <div className="absolute inset-0 bg-gradient-to-br from-peach-100 via-cream to-mint" />
              <div className="absolute top-[-40px] right-[-40px] w-48 h-48 bg-peach/20 rounded-full blur-[60px]" />
              <div className="absolute bottom-[-40px] left-[-40px] w-48 h-48 bg-sage/20 rounded-full blur-[60px]" />

              <div className="relative z-10 px-8 py-14 md:px-16 md:py-16 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-brown font-serif">
                  Envie d&apos;inscrire votre enfant ?
                </h2>
                <p className="text-brown-100 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
                  Contactez-nous pour planifier une visite de la crèche Petit à Petit
                  ou obtenir plus d&apos;informations.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2 px-8 py-4 bg-peach text-white font-bold rounded-full shadow-warm-lg hover:bg-peach-400 hover:shadow-warm-xl transition-all duration-300 text-lg"
                  >
                    Nous contacter
                    <ArrowRight
                      className="group-hover:translate-x-1 transition-transform"
                      size={20}
                    />
                  </Link>
                  <a
                    href="tel:0970991693"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-white text-brown font-bold rounded-full shadow-card hover:shadow-card-hover transition-all duration-300 text-lg border border-beige-300/80"
                  >
                    <Phone size={18} />
                    09 70 99 16 93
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

function InfoChip({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 border border-beige-200/60 shadow-sm text-sm text-brown-100">
      <span className="text-peach">{icon}</span>
      <span className="text-xs font-medium">{text}</span>
    </div>
  );
}
