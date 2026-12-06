import { AlertTriangle, Inbox, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
  className,
}: {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col items-center justify-center rounded-2xl border border-dashed border-line px-6 py-16 text-center", className)}>
      <span className="mb-4 grid size-12 place-items-center rounded-2xl border border-line bg-surface-2 text-gold-400">
        <Icon className="size-5" />
      </span>
      <h3 className="font-display text-base font-semibold text-fg">{title}</h3>
      {description ? <p className="mt-1.5 max-w-sm text-sm text-fg-muted">{description}</p> : null}
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

export function ErrorState({
  title = "Ada yang tidak berjalan sesuai rencana",
  description = "Data gagal dimuat. Coba muat ulang halaman atau hubungi tim kami bila masalah berlanjut.",
  onRetry,
}: {
  title?: string;
  description?: string;
  onRetry?: React.ReactNode;
}) {
  return (
    <div role="alert" className="flex flex-col items-center justify-center rounded-2xl border border-danger/25 bg-danger/5 px-6 py-16 text-center">
      <span className="mb-4 grid size-12 place-items-center rounded-2xl border border-danger/30 bg-danger/10 text-danger">
        <AlertTriangle className="size-5" />
      </span>
      <h3 className="font-display text-base font-semibold text-fg">{title}</h3>
      <p className="mt-1.5 max-w-sm text-sm text-fg-muted">{description}</p>
      {onRetry ? <div className="mt-5">{onRetry}</div> : null}
    </div>
  );
}
