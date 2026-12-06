import { formatIDR } from "@/lib/format";
import { cn } from "@/lib/utils";

export function PriceTag({
  price,
  originalPrice,
  size = "md",
  className,
}: {
  price: number;
  originalPrice?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  return (
    <span className={cn("inline-flex flex-wrap items-baseline gap-2", className)}>
      <span
        className={cn(
          "font-mono font-semibold text-fg",
          size === "sm" && "text-sm",
          size === "md" && "text-base",
          size === "lg" && "text-2xl",
          price === 0 && "text-success",
        )}
      >
        {price === 0 ? "Gratis" : formatIDR(price)}
      </span>
      {originalPrice && originalPrice > price ? (
        <span className={cn("font-mono text-fg-subtle line-through", size === "lg" ? "text-sm" : "text-xs")}>
          {formatIDR(originalPrice)}
        </span>
      ) : null}
    </span>
  );
}
