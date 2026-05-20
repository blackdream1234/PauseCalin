import fs from 'fs';
import path from 'path';
import Hero from "@/components/home/Hero";
import GalleryCarousel from "@/components/gallery/GalleryCarousel";
import { UserCheck, ShieldCheck, Heart, Clock, Users, BookOpen } from 'lucide-react';

// Server Action / Helper to get images
const getImages = (dirName: string) => {
  try {
    const dirPath = path.join(process.cwd(), 'public/images', dirName);
    const files = fs.readdirSync(dirPath);
    return files
      .filter(file => /\.(jpg|jpeg|png|webp)$/i.test(file))
      .map(file => `/images/${dirName}/${file}`);
  } catch (error) {
    console.error(`Error reading directory ${dirName}:`, error);
    return [];
  }
};

export default function Home() {
  const imagesLeveil = getImages('LOCAUX LEVEIL');
  const imagesPap = getImages('LOCAUX PAP');

  return (
    <div className="flex flex-col gap-12 pb-20">
      <Hero />

      {/* Features Section */}
      <section className="container mx-auto px-4" id="decouvrir">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: UserCheck, title: "Personnel Qualifié", desc: "Infirmière DE, Éducateurs, Auxiliaires : une équipe diplômée et passionnée." },
            { icon: ShieldCheck, title: "Sécurité & Hygiène", desc: "Des locaux aux normes strictes, nettoyés quotidiennement avec des produits écologiques." },
            { icon: Heart, title: "Approche Bienveillante", desc: "Respect du rythme de chaque enfant, motricité libre et écoute active." },
          ].map((feature, idx) => (
            <div key={idx} className="p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-400">
                <feature.icon size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-lg border border-teal-50">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">Qui sommes-nous ?</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              La crèche <strong>Pause Câlin</strong> est une structure associative (loi 1901) dédiée au bien-être des tout-petits.
              Nous accueillons vos enfants dans deux lieux de vie chaleureux et adaptés.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <InfoItem icon={Clock} title="Horaires Flexibles" desc="Ouvert du Lundi au Vendredi de 08h00 à 18h30. Fermetures annuelles : Août (3 semaines), Noël (1 semaine), Printemps (1 semaine)." />
              <InfoItem icon={Users} title="L'Équipe" desc="Une direction engagée, une infirmière, des éducatrices de jeunes enfants, et des animatrices dévouées." />
            </div>
            <div className="space-y-8">
              <InfoItem icon={BookOpen} title="Projet Éducatif" desc="Focalisé sur l'autonomie, la socialisation et l'éveil sensoriel. Nous incluons les familles dans la vie de la crèche." />
              <InfoItem icon={Heart} title="Adaptation" desc="Une période d'adaptation progressive est proposée pour assurer une transition en douceur pour bébé et parents." />
            </div>
          </div>
        </div>
      </section>

      {/* Galleries */}
      <section className="container mx-auto px-4" id="locaux">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-gray-800">Nos Espaces de Vie</h2>

        <div className="space-y-20">
          {imagesLeveil.length > 0 && (
            <GalleryCarousel images={imagesLeveil} title="Espace L'Éveil" />
          )}

          {imagesPap.length > 0 && (
            <GalleryCarousel images={imagesPap} title="Espace Petit à Petit" />
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="container mx-auto px-4 py-12 mb-12" id="contact">
        <div className="bg-teal-400 rounded-3xl p-12 text-center text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Envie de nous rejoindre ?</h2>
            <p className="text-teal-50 text-lg mb-8 max-w-2xl mx-auto">
              Les places sont limitées. Contactez-nous dès aujourd&apos;hui pour planifier une visite ou obtenir plus d&apos;informations.
            </p>
            <button className="px-8 py-4 bg-white text-teal-600 font-bold rounded-full shadow-lg hover:bg-gray-100 transition-colors">
              Nous Contacter
            </button>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>
        </div>
      </section>
    </div>
  );
}

function InfoItem({ icon: Icon, title, desc }: { icon: React.ElementType, title: string, desc: string }) {
  return (
    <div className="flex gap-4">
      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center text-teal-500">
        <Icon size={24} />
      </div>
      <div>
        <h4 className="font-bold text-gray-800 mb-2">{title}</h4>
        <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
