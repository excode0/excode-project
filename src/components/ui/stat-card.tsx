import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  hint,
  trend,
  icon: Icon,
  className,
}: {
  label: string;
  value: string;
  hint?: string;
  trend?: number;
  icon?: LucideIcon;
  className?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden rounded-2xl border border-line bg-surface-2/80 p-5", className)}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-fg-subtle">{label}</p>
          <p className="mt-2 font-display text-2xl font-bold tracking-tight text-fg">{value}</p>
        </div>
        {Icon ? (
          <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-gold-500/25 bg-gold-500/10 text-gold-400">
            <Icon className="size-4" />
          </span>
        ) : null}
      </div>
      <div className="mt-3 flex items-center gap-2 text-xs">
        {typeof trend === "number" ? (
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 font-mono text-[0.65rem]",
              trend >= 0 ? "bg-success/10 text-success" : "bg-danger/10 text-danger",
            )}
          >
            {trend >= 0 ? <ArrowUpRight className="size-3" /> : <ArrowDownRight className="size-3" />}
            {Math.abs(trend)}%
          </span>
        ) : null}
        {hint ? <span className="text-fg-subtle">{hint}</span> : null}
      </div>
    </div>
  );
}
