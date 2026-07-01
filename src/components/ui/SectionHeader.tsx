import ScrollFadeIn from "@/components/home/ScrollFadeIn";

interface SectionHeaderProps {
  badge: string;
  badgeColor?: "sage" | "peach" | "coral" | "mint";
  title: string;
  subtitle?: string;
}

const badgeStyles = {
  sage: "bg-sage-100 text-sage-400",
  peach: "bg-peach-100 text-peach-400",
  coral: "bg-coral-100 text-coral",
  mint: "bg-mint text-sage-400",
};

export default function SectionHeader({
  badge,
  badgeColor = "sage",
  title,
  subtitle,
}: SectionHeaderProps) {
  return (
    <ScrollFadeIn>
      <div className="text-center mb-12">
        <span
          className={`inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-4 ${badgeStyles[badgeColor]}`}
        >
          {badge}
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-brown font-serif mb-3">
          {title}
        </h2>
        {subtitle && (
          <p className="text-brown-100 max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </ScrollFadeIn>
  );
}
