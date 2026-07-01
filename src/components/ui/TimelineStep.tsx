interface TimelineStepProps {
  time: string;
  title: string;
  description: string;
  icon?: React.ReactNode;
  color?: "sage" | "peach" | "coral" | "mint";
  isLast?: boolean;
}

const colorMap = {
  sage: { bg: "bg-sage-100", dot: "bg-sage", line: "bg-sage-200" },
  peach: { bg: "bg-peach-100", dot: "bg-peach", line: "bg-peach-200" },
  coral: { bg: "bg-coral-100", dot: "bg-coral", line: "bg-coral-200" },
  mint: { bg: "bg-mint", dot: "bg-sage", line: "bg-sage-200" },
};

export default function TimelineStep({
  time,
  title,
  description,
  icon,
  color = "sage",
  isLast = false,
}: TimelineStepProps) {
  const c = colorMap[color];

  return (
    <div className="flex gap-4">
      {/* Timeline line + dot */}
      <div className="flex flex-col items-center">
        <div
          className={`w-10 h-10 rounded-xl ${c.bg} flex items-center justify-center shrink-0 z-10`}
        >
          {icon || (
            <div className={`w-3 h-3 rounded-full ${c.dot}`} />
          )}
        </div>
        {!isLast && (
          <div className={`w-0.5 flex-1 ${c.line} my-1`} />
        )}
      </div>

      {/* Content */}
      <div className="pb-8">
        <span className="text-xs font-bold text-peach uppercase tracking-wider">
          {time}
        </span>
        <h4 className="font-bold text-brown font-serif text-base mt-0.5 mb-1">
          {title}
        </h4>
        <p className="text-brown-100 text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}
