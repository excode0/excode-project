import { cn } from "@/lib/utils";

type LogoVariant = "icon" | "full" | "mono";

export function LogoMark({ className, mono = false }: { className?: string; mono?: boolean }) {
  const top = mono ? "currentColor" : "url(#logo-cream)";
  const mid = mono ? "currentColor" : "url(#logo-gold)";
  const bottom = mono ? "currentColor" : "url(#logo-gold-deep)";

  return (
    <svg
      viewBox="0 0 56 56"
      role="img"
      aria-label="Excode Project"
      className={cn("size-9", className)}
    >
      <defs>
        <linearGradient id="logo-cream" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FBF8F1" />
          <stop offset="100%" stopColor="#E9DFC9" />
        </linearGradient>
        <linearGradient id="logo-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F1D58D" />
          <stop offset="100%" stopColor="#D4A84A" />
        </linearGradient>
        <linearGradient id="logo-gold-deep" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E4BC63" />
          <stop offset="100%" stopColor="#8A6A28" />
        </linearGradient>
      </defs>
      <path d="M7 18.5 17.5 7h25.8l-8.9 9.4H20L12.6 25Z" fill={top} />
      <path d="M20.5 31.2 31 19.7h17.6l-8.9 9.4h-9.5l-7.4 8.6Z" fill={mid} />
      <path d="M14.5 44 25 32.5h22.6l-8.9 9.4H28l-7.4 8.6Z" fill={bottom} />
    </svg>
  );
}

export function Logo({
  variant = "full",
  className,
  markClassName,
}: {
  variant?: LogoVariant;
  className?: string;
  markClassName?: string;
}) {
  if (variant === "icon") {
    return <LogoMark className={cn("size-9", className)} mono={false} />;
  }

  const mono = variant === "mono";

  return (
    <span className={cn("inline-flex items-center gap-3", className)} aria-label="Excode Project">
      <LogoMark className={cn("size-8 shrink-0", markClassName)} mono={mono} />
      <span
        aria-hidden="true"
        className={cn(
          "h-7 w-px shrink-0",
          mono ? "bg-current opacity-40" : "bg-gradient-to-b from-gold-300/80 via-gold-500/60 to-transparent",
        )}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-xl tracking-tight",
            mono ? "text-current" : "text-cream-50",
          )}
        >
          <span className="font-extrabold">Ex</span>
          <span className="font-normal">code</span>
        </span>
        <span
          className={cn(
            "mt-1 font-display text-[0.4rem] font-medium tracking-[0.34em]",
            mono ? "text-current opacity-60" : "text-gold-400",
          )}
        >
          BUILD • LEARN • INNOVATE
        </span>
      </span>
    </span>
  );
}
