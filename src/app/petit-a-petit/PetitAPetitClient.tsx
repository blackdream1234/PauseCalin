"use client";

import {
  Heart,
  Users,
  Briefcase,
  Coffee,
  ShieldCheck,
  HandHeart,
  Clock,
  Sunrise,
  Apple,
  Sun,
  Moon,
  Sunset,
  Baby,
  Droplets,
  Sparkles,
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import ScrollFadeIn from "@/components/home/ScrollFadeIn";
import Accordion from "@/components/ui/Accordion";
import TimelineStep from "@/components/ui/TimelineStep";

export default function PetitAPetitClient() {
  return (
    <>
      {/* ===== Journée Type (Timeline) ===== */}
      <section className="py-16 bg-beige/40">
        <div className="max-w-[1200px] mx-auto px-5">
          <SectionHeader
            badge="Au quotidien"
            badgeColor="peach"
            title="Une journée à Pause Câlin"
            subtitle="Du premier bisou du matin au dernier câlin du soir."
          />

          <div className="max-w-2xl mx-auto">
            <ScrollFadeIn>
              <TimelineStep
                time="8h00 – 9h30"
                title="Accueil du matin"
                description="Un dernier bisou à papa et maman. Les arrivées sont échelonnées pour un accueil personnalisé et des échanges avec les parents."
                icon={<Sunrise size={18} className="text-peach" />}
                color="peach"
              />
            </ScrollFadeIn>
            <ScrollFadeIn delay={0.05}>
              <TimelineStep
                time="9h30"
                title="Collation"
                description="Fruits, eau, pain — pas de sucre ni de jus de fruits. C'est toujours l'occasion de signer avec les mains : fruits, goûts et émotions !"
                icon={<Apple size={18} className="text-sage" />}
                color="sage"
              />
            </ScrollFadeIn>
            <ScrollFadeIn delay={0.1}>
              <TimelineStep
                time="10h00 – 11h30"
                title="Activités & jeux"
                description="Dedans et dans le jardin ! Peinture, pâte à modeler, parcours de psychomotricité, jeux d'imitation, coins livres, chansons, marionnettes, cuisine... Et une fois par semaine : découvertes en anglais !"
                icon={<Sun size={18} className="text-peach" />}
                color="peach"
              />
            </ScrollFadeIn>
            <ScrollFadeIn delay={0.15}>
              <TimelineStep
                time="11h30 – 12h30"
                title="Le repas"
                description="Repas bio, variés et équilibrés préparés par Petibio. Chez les grands en autonomie, chez les petits avec accompagnement individualisé."
                icon={<Apple size={18} className="text-sage" />}
                color="sage"
              />
            </ScrollFadeIn>
            <ScrollFadeIn delay={0.2}>
              <TimelineStep
                time="12h30 – 15h00"
                title="Sieste"
                description="Chacun son rythme d'endormissement et de réveil. Avec son doudou bien sûr ! Préparation au repos dans le calme et la bienveillance."
                icon={<Moon size={18} className="text-peach" />}
                color="peach"
              />
            </ScrollFadeIn>
            <ScrollFadeIn delay={0.25}>
              <TimelineStep
                time="15h00 – 16h00"
                title="Goûter & activités"
                description="Pour ceux qui sont réveillés — les autres ce sera plus tard ! Goûter et biberon pour les plus petits, puis des activités calmes."
                icon={<Coffee size={18} className="text-sage" />}
                color="sage"
              />
            </ScrollFadeIn>
            <ScrollFadeIn delay={0.3}>
              <TimelineStep
                time="16h30 – 18h30"
                title="Départs & retrouvailles"
                description="L'heure des premiers départs. Échanges avec les parents sur la journée de l'enfant. À demain !"
                icon={<Sunset size={18} className="text-peach" />}
                color="peach"
                isLast
              />
            </ScrollFadeIn>
          </div>
        </div>
      </section>

      {/* ===== Familiarisation ===== */}
      <section className="py-16 bg-cream">
        <div className="max-w-[1200px] mx-auto px-5">
          <SectionHeader
            badge="Bienvenue"
            badgeColor="mint"
            title="La période de familiarisation"
            subtitle="Une étape essentielle pensée de manière individualisée, ajustée au rythme de chaque enfant et de sa famille."
          />

          <ScrollFadeIn>
            <div className="warm-card p-7 mb-8">
              <p className="text-brown-100 text-sm leading-relaxed mb-3">
                Bien plus qu&apos;une simple période de transition, la familiarisation représente les premiers
                temps de rencontre entre l&apos;enfant, sa famille et l&apos;équipe. Durant cette phase, une
                <strong> professionnelle référente</strong> accompagne prioritairement l&apos;enfant et sa famille.
              </p>
              <p className="text-brown-100 text-sm leading-relaxed">
                Ce planning reste indicatif et toujours adaptable en fonction des réactions de l&apos;enfant.
              </p>
            </div>
          </ScrollFadeIn>

          <div className="max-w-2xl mx-auto">
            <ScrollFadeIn delay={0.05}>
              <TimelineStep
                time="Jour 1"
                title="Découverte ensemble"
                description="9h30 – 10h30 : L'enfant découvre la crèche accompagné d'au moins un parent. Premiers contacts avec l'équipe et l'environnement."
                icon={<Baby size={18} className="text-sage" />}
                color="sage"
              />
            </ScrollFadeIn>
            <ScrollFadeIn delay={0.1}>
              <TimelineStep
                time="Jour 2"
                title="Première séparation"
                description="9h30 – 11h : Première séparation d'une heure. L'enfant commence à créer ses repères dans un cadre contenant et sécurisant."
                icon={<Heart size={18} className="text-peach" />}
                color="peach"
              />
            </ScrollFadeIn>
            <ScrollFadeIn delay={0.15}>
              <TimelineStep
                time="Jour 3"
                title="Le premier repas"
                description="9h30 – 12h30 : L'enfant reste pour le repas, sans parent. L'équipe veille à son confort et verbalise chaque étape."
                icon={<Apple size={18} className="text-sage" />}
                color="sage"
              />
            </ScrollFadeIn>
            <ScrollFadeIn delay={0.2}>
              <TimelineStep
                time="Jour 4"
                title="La première sieste"
                description="9h30 – 14h30 : En fonction de la sieste de l'enfant. Les parents restent joignables et disponibles au cas où."
                icon={<Moon size={18} className="text-peach" />}
                color="peach"
              />
            </ScrollFadeIn>
            <ScrollFadeIn delay={0.25}>
              <TimelineStep
                time="Jour 5"
                title="Petite journée complète"
                description="8h30/9h – 17h : Première petite journée. L'enfant vit tous les temps du quotidien : jeux, repas, repos et retrouvailles."
                icon={<Sun size={18} className="text-sage" />}
                color="sage"
                isLast
              />
            </ScrollFadeIn>
          </div>
        </div>
      </section>

      {/* ===== Soins & Hygiène ===== */}
      <section className="py-16 bg-beige/40">
        <div className="max-w-[1200px] mx-auto px-5">
          <SectionHeader
            badge="Bien-être"
            badgeColor="sage"
            title="Soins & Hygiène"
            subtitle="Des temps de soin considérés comme des moments éducatifs à part entière."
          />

          <div className="max-w-3xl mx-auto">
            <Accordion
              allowMultiple
              items={[
                {
                  title: "Soins et changes des bébés",
                  icon: <Baby size={18} className="text-sage" />,
                  content: (
                    <p>
                      Les soins et changes sont réalisés <strong>exclusivement en temps individuel</strong>,
                      dans un environnement calme et sécurisant. Ces temps privilégiés permettent à
                      l&apos;adulte de verbaliser les gestes effectués et de respecter le rythme de l&apos;enfant.
                    </p>
                  ),
                },
                {
                  title: "Changes chez les plus grands",
                  icon: <Users size={18} className="text-sage" />,
                  content: (
                    <p>
                      Chez les grands, les changes sont réalisés par petits groupes de <strong>quatre enfants
                      maximum</strong>. L&apos;équipe favorise le change debout lorsque adapté, ou la montée
                      autonome via un escalier intégré. L&apos;enfant est encouragé à participer activement.
                    </p>
                  ),
                },
                {
                  title: "Produits utilisés",
                  icon: <Droplets size={18} className="text-sage" />,
                  content: (
                    <p>
                      <strong>Seule de l&apos;eau est utilisée en cas d&apos;urine</strong>, et de l&apos;eau avec du savon en
                      cas de selles. Pas de lingettes. Cette approche raisonnée limite l&apos;impact
                      environnemental et préserve la santé des enfants.
                    </p>
                  ),
                },
                {
                  title: "Acquisition de la propreté",
                  icon: <Sparkles size={18} className="text-sage" />,
                  content: (
                    <p>
                      L&apos;accès aux toilettes est proposé en fonction du développement de l&apos;enfant. Le
                      lavage des mains est réalisé avec l&apos;accompagnement de l&apos;adulte pour favoriser
                      l&apos;acquisition progressive des règles d&apos;hygiène.
                    </p>
                  ),
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* ===== Projet Social (Accordion) ===== */}
      <section className="py-16 bg-cream">
        <div className="max-w-[1200px] mx-auto px-5">
          <SectionHeader
            badge="Engagement"
            badgeColor="coral"
            title="Notre Projet Social"
            subtitle="L'association Pause-Câlin développe un projet social favorisant l'accessibilité, l'inclusion et l'accompagnement des familles."
          />

          <div className="max-w-3xl mx-auto">
            <Accordion
              allowMultiple
              items={[
                {
                  title: "Soutien à la parentalité au quotidien",
                  icon: <HandHeart size={18} className="text-peach" />,
                  content: (
                    <div className="space-y-3">
                      <p>
                        Un soutien continu, intégré au fonctionnement quotidien, notamment lors des
                        <strong> temps d&apos;accueil du matin et du soir</strong>. Les équipes sont disponibles pour :
                      </p>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>Recueillir les besoins des parents</li>
                        <li>Les accompagner dans leur rôle éducatif</li>
                        <li>Partager des observations sur le développement de leur enfant</li>
                        <li>Proposer des conseils en lien avec le quotidien familial</li>
                      </ul>
                    </div>
                  ),
                },
                {
                  title: "Accompagnement des familles en situation de fragilité",
                  icon: <Heart size={18} className="text-coral" />,
                  content: (
                    <p>
                      Un <strong>accompagnement renforcé et personnalisé</strong> peut être proposé aux familles
                      rencontrant des fragilités (isolement, épuisement parental, difficultés d&apos;insertion…).
                      Il s&apos;appuie sur un travail coordonné entre la direction, le RSAI et les partenaires
                      institutionnels, dans le respect de la confidentialité et de la bienveillance.
                    </p>
                  ),
                },
                {
                  title: "Projet « Café des parents »",
                  icon: <Coffee size={18} className="text-peach" />,
                  content: (
                    <p>
                      En cours de création, ce projet vise à favoriser les espaces d&apos;échange entre parents,
                      la prévention précoce et le soutien aux compétences parentales. Un espace dédié
                      est en cours d&apos;aménagement pour des rencontres conviviales et sécurisantes.
                    </p>
                  ),
                },
                {
                  title: "Dispositif AVIP – Insertion professionnelle",
                  icon: <Briefcase size={18} className="text-sage" />,
                  content: (
                    <div className="space-y-3">
                      <p>
                        L&apos;association est engagée dans le <strong>dispositif AVIP</strong> (À Vocation d&apos;Insertion
                        Professionnelle). Des places sont réservées pour les familles :
                      </p>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>Engagées dans un parcours d&apos;insertion professionnelle</li>
                        <li>En recherche d&apos;emploi</li>
                        <li>En formation</li>
                      </ul>
                      <p>
                        L&apos;accueil contribue à lever les freins à l&apos;emploi et à favoriser l&apos;égalité des
                        chances dès la petite enfance.
                      </p>
                    </div>
                  ),
                },
                {
                  title: "La crèche associative : un engagement partagé",
                  icon: <Users size={18} className="text-sage" />,
                  content: (
                    <div className="space-y-3">
                      <p>
                        L&apos;adhésion permet de s&apos;impliquer au-delà du simple mode de garde : rôle au
                        conseil d&apos;administration, entraide, coéducation.
                      </p>
                      <p>
                        Les parents participent à différentes commissions : <strong>bricolage, couture,
                        informatique, juridique, jardinage, ACEPP</strong>, pour faire évoluer l&apos;association
                        en fonction de leurs besoins.
                      </p>
                    </div>
                  ),
                },
                {
                  title: "Prestations d'accueil",
                  icon: <Clock size={18} className="text-peach" />,
                  content: (
                    <div className="space-y-3">
                      <p><strong>Accueil régulier :</strong> Attribution via la commission de la mairie de Toulouse. Contrat en 2 périodes : août–décembre et janvier–juillet.</p>
                      <p><strong>Accueil occasionnel :</strong> Jours supplémentaires en cas de besoin pour les enfants à temps partiel.</p>
                      <p><strong>Accueil temporaire :</strong> Un moyen de garde défini sur un temps donné pour les familles dans le besoin.</p>
                      <p><strong>Accueil d&apos;urgence :</strong> Soutien aux familles en difficultés lors de situations imprévues.</p>
                    </div>
                  ),
                },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
