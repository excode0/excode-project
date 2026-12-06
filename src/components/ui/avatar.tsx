import { cn } from "@/lib/utils";

export function Avatar({
  initials,
  accent = "#D4A84A",
  size = "md",
  className,
  online,
}: {
  initials: string;
  accent?: string;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
  online?: boolean;
}) {
  const sizes = {
    xs: "size-6 text-[0.58rem]",
    sm: "size-8 text-[0.65rem]",
    md: "size-10 text-xs",
    lg: "size-14 text-base",
  };

  return (
    <span className={cn("relative inline-flex shrink-0", className)}>
      <span
        className={cn(
          "grid place-items-center rounded-full border border-white/10 font-display font-semibold text-ink-950",
          sizes[size],
        )}
        style={{ background: `linear-gradient(135deg, ${accent}, #8A6A28)` }}
        aria-hidden="true"
      >
        {initials}
      </span>
      {online ? (
        <span className="absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full border-2 border-surface bg-success" />
      ) : null}
    </span>
  );
}
