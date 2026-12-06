import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Rating({
  value,
  count,
  size = "sm",
  className,
}: {
  value: number;
  count?: number;
  size?: "sm" | "md";
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-1", className)} aria-label={`Rating ${value} dari 5`}>
      <span className="flex" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            className={cn(
              size === "sm" ? "size-3.5" : "size-4",
              index < Math.round(value) ? "fill-gold-400 text-gold-400" : "fill-transparent text-line-strong",
            )}
          />
        ))}
      </span>
      <span className={cn("font-mono text-fg-muted", size === "sm" ? "text-[0.7rem]" : "text-xs")}>
        {value.toFixed(1)}
        {typeof count === "number" ? <span className="text-fg-subtle"> ({count})</span> : null}
      </span>
    </span>
  );
}
