import type { BadgeTone } from "./badge";
import { Badge } from "./badge";

const orderMap: Record<string, { label: string; tone: BadgeTone }> = {
  pending: { label: "Menunggu", tone: "warning" },
  paid: { label: "Dibayar", tone: "success" },
  processing: { label: "Diproses", tone: "info" },
  completed: { label: "Selesai", tone: "success" },
  refunded: { label: "Refund", tone: "neutral" },
  cancelled: { label: "Batal", tone: "danger" },
};

const projectMap: Record<string, { label: string; tone: BadgeTone }> = {
  brief: { label: "Brief", tone: "neutral" },
  scoping: { label: "Scoping", tone: "info" },
  in_progress: { label: "Berjalan", tone: "gold" },
  review: { label: "Review", tone: "warning" },
  completed: { label: "Selesai", tone: "success" },
  on_hold: { label: "Ditahan", tone: "danger" },
};

const taskMap: Record<string, { label: string; tone: BadgeTone }> = {
  backlog: { label: "Backlog", tone: "neutral" },
  todo: { label: "To do", tone: "outline" },
  in_progress: { label: "Dikerjakan", tone: "gold" },
  review: { label: "Review", tone: "warning" },
  done: { label: "Selesai", tone: "success" },
};

const ticketMap: Record<string, { label: string; tone: BadgeTone }> = {
  open: { label: "Terbuka", tone: "info" },
  pending: { label: "Menunggu", tone: "warning" },
  resolved: { label: "Selesai", tone: "success" },
  closed: { label: "Ditutup", tone: "neutral" },
};

const userMap: Record<string, { label: string; tone: BadgeTone }> = {
  active: { label: "Aktif", tone: "success" },
  invited: { label: "Diundang", tone: "warning" },
  inactive: { label: "Nonaktif", tone: "neutral" },
};

const priorityMap: Record<string, { label: string; tone: BadgeTone }> = {
  low: { label: "Rendah", tone: "neutral" },
  medium: { label: "Sedang", tone: "info" },
  high: { label: "Tinggi", tone: "warning" },
  urgent: { label: "Urgent", tone: "danger" },
};

const maps = {
  order: orderMap,
  project: projectMap,
  task: taskMap,
  ticket: ticketMap,
  user: userMap,
  priority: priorityMap,
};

export function StatusBadge({ status, type }: { status: string; type: keyof typeof maps }) {
  const entry = maps[type][status] ?? { label: status, tone: "neutral" as BadgeTone };
  return <Badge tone={entry.tone}>{entry.label}</Badge>;
}
