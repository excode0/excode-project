import { CATEGORIES } from "@/lib/constants";
import type { CategorySlug } from "@/lib/constants";
import { cn } from "@/lib/utils";

function hash(value: string) {
  let result = 0;
  for (let index = 0; index < value.length; index += 1) {
    result = (result << 5) - result + value.charCodeAt(index);
    result |= 0;
  }
  return Math.abs(result);
}

const patterns = [
  {
    glow: "left-[-15%] top-[-20%] size-[70%]",
    glow2: "right-[-10%] bottom-[-25%] size-[55%]",
    rotation: "rotate-[-18deg]",
    offset: "translate-x-[8%]",
  },
  {
    glow: "right-[-20%] top-[-10%] size-[75%]",
    glow2: "left-[-15%] bottom-[-20%] size-[50%]",
    rotation: "rotate-[-24deg]",
    offset: "translate-x-[-6%]",
  },
  {
    glow: "left-[15%] top-[-35%] size-[90%]",
    glow2: "right-[-20%] bottom-[-20%] size-[45%]",
    rotation: "rotate-[-12deg]",
    offset: "translate-x-[14%]",
  },
  {
    glow: "right-[-25%] top-[-25%] size-[80%]",
    glow2: "left-[-10%] bottom-[-30%] size-[60%]",
    rotation: "rotate-[-30deg]",
    offset: "translate-x-[0%]",
  },
];

export function ProductArt({
  seed,
  category,
  className,
  label,
  compact = false,
}: {
  seed: string;
  category: CategorySlug;
  className?: string;
  label?: string;
  compact?: boolean;
}) {
  const pattern = patterns[hash(seed) % patterns.length];
  const categoryName = CATEGORIES.find((item) => item.slug === category)?.name ?? "Excode";

  return (
    <div
      className={cn(
        "noise relative isolate overflow-hidden bg-ink-900",
        className,
      )}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_20%_0%,rgba(212,168,74,0.14),transparent_55%)]" />
      <div
        className={cn(
          "absolute rounded-full bg-gold-500/20 blur-3xl",
          pattern.glow,
        )}
      />
      <div className={cn("absolute rounded-full bg-gold-700/20 blur-3xl", pattern.glow2)} />

      <div className="absolute inset-0 opacity-[0.09] [background-image:linear-gradient(to_right,#F1D58D_1px,transparent_1px),linear-gradient(to_bottom,#F1D58D_1px,transparent_1px)] [background-size:42px_42px]" />

      <div className={cn("absolute inset-0 flex items-center justify-center", pattern.offset)}>
        <div className={cn("relative h-[58%] w-[68%]", pattern.rotation)}>
          <div className="absolute inset-x-[12%] top-0 h-[26%] rounded-sm bg-gradient-to-br from-cream-50 to-cream-100/80" />
          <div className="absolute inset-x-[20%] top-[34%] h-[26%] rounded-sm bg-gradient-to-br from-gold-300 to-gold-500" />
          <div className="absolute inset-x-[6%] top-[68%] h-[26%] rounded-sm bg-gradient-to-br from-gold-500 to-gold-700" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/40 to-transparent" />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink-950/85 via-ink-950/30 to-transparent p-4">
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-gold-300/90">
          {label ?? categoryName}
        </span>
        {!compact ? (
          <span className="font-display text-[0.58rem] uppercase tracking-[0.28em] text-cream-400">
            Excode · {seed.slice(0, 3).toUpperCase()}
          </span>
        ) : null}
      </div>
    </div>
  );
}
