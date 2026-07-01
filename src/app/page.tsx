import fs from "fs";
import path from "path";
import Hero from "@/components/home/Hero";
import SplineScene from "@/components/home/SplineScene";
import GalleryCarousel from "@/components/gallery/GalleryCarousel";
import ScrollFadeIn from "@/components/home/ScrollFadeIn";
import Link from "next/link";
import {
  UserCheck,
  ShieldCheck,
  Heart,
  Clock,
  Users,
  BookOpen,
  Sparkles,
  HandHeart,
  Eye,
  ArrowRight,
  Star,
  Leaf,
  Puzzle,
} from "lucide-react";

// Server Action / Helper to get images
const getImages = (dirName: string) => {
  try {
    const dirPath = path.join(process.cwd(), "public/images", dirName);
    const files = fs.readdirSync(dirPath);
    return files
      .filter((file) => /\.(jpg|jpeg|png|webp)$/i.test(file))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((file) => `/images/${dirName}/${encodeURIComponent(file)}`);
  } catch (error) {
    console.error(`Error reading directory ${dirName}:`, error);
    return [];
  }
};

export default function Home() {
  const imagesLeveil = getImages("locaux-leveil");
  const imagesPap = getImages("locaux-pap");

  return (
    <div className="flex flex-col">
      <Hero />

      {/* ===== Spline Showcase Section ===== */}
      <section className="py-16 bg-beige/40 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-5">
          <ScrollFadeIn>
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 rounded-full bg-mint text-sage-400 text-sm font-medium mb-4">
                Nouveauté
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-brown font-serif mb-3">
                Une bulle d&apos;émerveillement
              </h2>
              <p className="text-brown-100 max-w-xl mx-auto">
                Une touche d&apos;animation pensée avec soin, pour que chaque
                visite ressemble à une petite bulle de douceur.
              </p>
            </div>
          </ScrollFadeIn>
          <ScrollFadeIn delay={0.1}>
            <SplineScene height={560} />
          </ScrollFadeIn>
        </div>
      </section>

      {/* ===== Features Section ===== */}
      <section className="py-16 bg-cream" id="decouvrir">
        <div className="max-w-[1200px] mx-auto px-5">
          <ScrollFadeIn>
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 rounded-full bg-sage-100 text-sage-400 text-sm font-medium mb-4">
                Nos engagements
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-brown font-serif mb-3">
                Pourquoi choisir Pause Câlin ?
              </h2>
              <p className="text-brown-100 max-w-xl mx-auto">
                Un accompagnement professionnel et bienveillant pour chaque
                enfant.
              </p>
            </div>
          </ScrollFadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: UserCheck,
                title: "Personnel Qualifié",
                desc: "Infirmière DE, éducateurs, auxiliaires : une équipe diplômée et passionnée.",
                color: "sage",
              },
              {
                icon: ShieldCheck,
                title: "Sécurité & Hygiène",
                desc: "Des locaux aux normes strictes, nettoyés quotidiennement avec des produits écologiques.",
                color: "peach",
              },
              {
                icon: Heart,
                title: "Approche Bienveillante",
                desc: "Respect du rythme de chaque enfant, motricité libre et écoute active.",
                color: "coral",
              },
            ].map((feature, idx) => (
              <ScrollFadeIn key={idx} delay={idx * 0.1}>
                <FeatureCard {...feature} />
              </ScrollFadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ===== About Section ===== */}
      <section className="py-16 bg-beige/40">
        <div className="max-w-[1200px] mx-auto px-5">
          <ScrollFadeIn>
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 rounded-full bg-peach-100 text-peach-400 text-sm font-medium mb-4">
                Notre histoire
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-brown font-serif mb-3">
                Qui sommes-nous ?
              </h2>
              <p className="text-brown-100 max-w-2xl mx-auto leading-relaxed">
                La crèche <strong>Pause Câlin</strong> est une structure
                associative (loi 1901) dédiée au bien-être des tout-petits. Nous
                accueillons vos enfants dans deux lieux de vie chaleureux et
                adaptés à Toulouse.
              </p>
            </div>
          </ScrollFadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Clock,
                title: "Horaires flexibles",
                desc: "Ouvert du lundi au vendredi, de 08h00 à 18h30.",
                bg: "bg-sage-100",
                iconColor: "text-sage",
                border: "border-sage-200/50",
              },
              {
                icon: BookOpen,
                title: "Projet éducatif",
                desc: "Autonomie, socialisation et éveil sensoriel au cœur de notre approche.",
                bg: "bg-peach-100",
                iconColor: "text-peach",
                border: "border-peach-200/50",
              },
              {
                icon: Users,
                title: "Équipe engagée",
                desc: "Direction, infirmière, éducatrices et animatrices dévouées.",
                bg: "bg-mint",
                iconColor: "text-sage-400",
                border: "border-sage-200/50",
              },
              {
                icon: HandHeart,
                title: "Adaptation progressive",
                desc: "Une transition en douceur pour bébé et parents.",
                bg: "bg-coral-100",
                iconColor: "text-coral",
                border: "border-coral-200/50",
              },
            ].map((item, idx) => (
              <ScrollFadeIn key={idx} delay={idx * 0.08}>
                <div
                  className={`warm-card p-6 h-full ${item.border} group`}
                >
                  <div
                    className={`w-12 h-12 rounded-2xl ${item.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <item.icon size={22} className={item.iconColor} />
                  </div>
                  <h4 className="font-bold text-brown mb-2 font-serif text-base">
                    {item.title}
                  </h4>
                  <p className="text-brown-100 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </ScrollFadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Spaces Section ===== */}
      <section className="py-16 bg-cream" id="locaux">
        <div className="max-w-[1200px] mx-auto px-5">
          <ScrollFadeIn>
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 rounded-full bg-mint text-sage-400 text-sm font-medium mb-4">
                Nos lieux
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-brown font-serif mb-3">
                Nos Espaces de Vie
              </h2>
              <p className="text-brown-100 max-w-xl mx-auto">
                Deux structures chaleureuses et sécurisées au cœur de Toulouse.
              </p>
            </div>
          </ScrollFadeIn>

          <div className="space-y-14">
            {imagesLeveil.length > 0 && (
              <ScrollFadeIn>
                <div className="bg-white rounded-3xl p-5 md:p-8 shadow-card border border-beige-200/60">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-sage-100 flex items-center justify-center">
                      <Star size={18} className="text-sage" />
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-brown font-serif">
                        Espace L&apos;Éveil
                      </h3>
                      <p className="text-sm text-brown-100">
                        Un espace lumineux pour les premiers pas
                      </p>
                    </div>
                  </div>
                  <GalleryCarousel images={imagesLeveil} title="" />
                </div>
              </ScrollFadeIn>
            )}

            {imagesPap.length > 0 && (
              <ScrollFadeIn>
                <div className="bg-white rounded-3xl p-5 md:p-8 shadow-card border border-beige-200/60">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-peach-100 flex items-center justify-center">
                      <Leaf size={18} className="text-peach" />
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-brown font-serif">
                        Espace Petit à Petit
                      </h3>
                      <p className="text-sm text-brown-100">
                        Grandir en confiance, étape par étape
                      </p>
                    </div>
                  </div>
                  <GalleryCarousel images={imagesPap} title="" />
                </div>
              </ScrollFadeIn>
            )}
          </div>
        </div>
      </section>

      {/* ===== Educational Project Section ===== */}
      <section className="py-16 bg-beige/40">
        <div className="max-w-[1200px] mx-auto px-5">
          <ScrollFadeIn>
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 rounded-full bg-coral-100 text-coral text-sm font-medium mb-4">
                Notre pédagogie
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-brown font-serif mb-3">
                Notre Projet Éducatif
              </h2>
              <p className="text-brown-100 max-w-xl mx-auto">
                Trois piliers pour accompagner chaque enfant dans son
                épanouissement.
              </p>
            </div>
          </ScrollFadeIn>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Sparkles,
                title: "Autonomie",
                desc: "Encourager l'enfant à explorer, essayer, et découvrir par lui-même dans un cadre sécurisé. Chaque petit progrès est une grande victoire.",
                bg: "bg-sage-100",
                iconColor: "text-sage",
                accent: "border-sage-200",
              },
              {
                icon: Users,
                title: "Socialisation",
                desc: "Apprendre à vivre ensemble, partager, et communiquer. Les interactions entre enfants sont au cœur de notre quotidien.",
                bg: "bg-peach-100",
                iconColor: "text-peach",
                accent: "border-peach-200",
              },
              {
                icon: Eye,
                title: "Éveil sensoriel",
                desc: "Des ateliers variés — musique, peinture, nature, motricité — pour stimuler tous les sens et nourrir la curiosité naturelle.",
                bg: "bg-mint",
                iconColor: "text-sage-400",
                accent: "border-mint-300",
              },
            ].map((pillar, idx) => (
              <ScrollFadeIn key={idx} delay={idx * 0.1}>
                <div
                  className={`warm-card p-7 h-full border-t-4 ${pillar.accent}`}
                >
                  <div
                    className={`w-14 h-14 rounded-2xl ${pillar.bg} flex items-center justify-center mb-5`}
                  >
                    <pillar.icon size={26} className={pillar.iconColor} />
                  </div>
                  <h3 className="text-xl font-bold text-brown mb-3 font-serif">
                    {pillar.title}
                  </h3>
                  <p className="text-brown-100 text-sm leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </ScrollFadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Contact / CTA Section ===== */}
      <section className="py-16 bg-cream" id="contact">
        <div className="max-w-[1200px] mx-auto px-5">
          <ScrollFadeIn>
            <div className="relative rounded-3xl overflow-hidden shadow-warm-xl">
              {/* Gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-peach-100 via-cream to-mint" />

              {/* Decorative shapes */}
              <div className="absolute top-[-40px] right-[-40px] w-48 h-48 bg-peach/20 rounded-full blur-[60px]" />
              <div className="absolute bottom-[-40px] left-[-40px] w-48 h-48 bg-sage/20 rounded-full blur-[60px]" />

              <div className="relative z-10 px-8 py-14 md:px-16 md:py-16 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/60 border border-peach-200/40 text-peach-400 text-sm font-medium mb-6">
                  <Puzzle size={14} />
                  Places limitées
                </div>

                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-brown font-serif">
                  Envie de nous rejoindre ?
                </h2>
                <p className="text-brown-100 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
                  Les places sont limitées. Contactez-nous pour planifier une
                  visite ou obtenir plus d&apos;informations sur nos deux
                  structures.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2 px-8 py-4 bg-peach text-white font-bold rounded-full shadow-warm-lg hover:bg-peach-400 hover:shadow-warm-xl transition-all duration-300 text-lg"
                  >
                    Contactez-nous
                    <ArrowRight
                      className="group-hover:translate-x-1 transition-transform"
                      size={20}
                    />
                  </Link>
                  <Link
                    href="/petit-a-petit"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-white text-brown font-bold rounded-full shadow-card hover:shadow-card-hover transition-all duration-300 text-lg border border-beige-300/80"
                  >
                    Découvrir Petit à Petit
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

/* ===== Sub-components ===== */

function FeatureCard({
  icon: Icon,
  title,
  desc,
  color,
}: {
  icon: React.ElementType;
  title: string;
  desc: string;
  color: string;
}) {
  const colorMap: Record<string, { bg: string; text: string; border: string }> =
    {
      sage: {
        bg: "bg-sage-100",
        text: "text-sage",
        border: "border-sage-200/50",
      },
      peach: {
        bg: "bg-peach-100",
        text: "text-peach",
        border: "border-peach-200/50",
      },
      coral: {
        bg: "bg-coral-100",
        text: "text-coral",
        border: "border-coral-200/50",
      },
    };

  const c = colorMap[color] || colorMap.sage;

  return (
    <div className={`warm-card p-7 text-center h-full ${c.border} group`}>
      <div
        className={`w-14 h-14 mx-auto mb-5 ${c.bg} rounded-2xl flex items-center justify-center ${c.text} group-hover:scale-110 transition-transform duration-300`}
      >
        <Icon size={26} />
      </div>
      <h3 className="text-lg font-bold mb-2 text-brown font-serif">
        {title}
      </h3>
      <p className="text-brown-100 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}
