"use client";

import { useState } from "react";
import { LifeBuoy, MessageSquare, Plus, Send } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Panel } from "@/components/dashboard/panel";
import { EmptyState } from "@/components/ui/empty-state";
import { formatShortDate } from "@/lib/format";
import type { Ticket } from "@/types";
import { cn } from "@/lib/utils";

export function TicketsView({ tickets }: { tickets: Ticket[] }) {
  const [items, setItems] = useState(tickets);
  const [selectedId, setSelectedId] = useState(tickets[0]?.id ?? "");
  const [reply, setReply] = useState("");
  const selected = items.find((ticket) => ticket.id === selectedId) ?? items[0];

  function sendReply() {
    if (!reply.trim() || !selected) return;
    setItems((prev) =>
      prev.map((ticket) =>
        ticket.id === selected.id
          ? {
              ...ticket,
              status: "pending",
              updatedAt: new Date().toISOString(),
              messages: [
                ...ticket.messages,
                { id: `MSG-${Date.now()}`, author: "Support Excode", role: "support", message: reply.trim(), createdAt: new Date().toISOString() },
              ],
            }
          : ticket,
      ),
    );
    setReply("");
    toast.success("Balasan terkirim");
  }

  return (
    <div>
      <PageHeader
        eyebrow="Support"
        title="Support Tickets"
        description="Kelola pertanyaan dan kendala dengan riwayat percakapan yang jelas."
        actions={<Button size="sm" onClick={() => toast.info("Form tiket baru")}><Plus className="size-3.5" /> Tiket baru</Button>}
      />
      <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
        <Panel title="Semua tiket" description={`${items.filter((ticket) => ticket.status === "open").length} terbuka`} bodyClassName="p-0">
          <ul className="max-h-[560px] divide-y divide-line/60 overflow-y-auto">
            {items.map((ticket) => (
              <li key={ticket.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(ticket.id)}
                  className={cn(
                    "w-full px-4 py-3 text-left transition-colors hover:bg-elevated/60",
                    selected?.id === ticket.id && "bg-gold-500/[0.04]",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[0.55rem] text-fg-subtle">{ticket.code}</span>
                    <StatusBadge type="ticket" status={ticket.status} />
                  </div>
                  <p className="mt-1 line-clamp-1 text-[0.7rem] font-medium text-fg">{ticket.subject}</p>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <span className="text-[0.6rem] text-fg-muted">{ticket.client}</span>
                    <span className="font-mono text-[0.52rem] text-fg-subtle">{formatShortDate(ticket.updatedAt)}</span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </Panel>

        {selected ? (
          <Panel
            title={selected.subject}
            description={`${selected.code} · ${selected.client}`}
            action={<StatusBadge type="ticket" status={selected.status} />}
            bodyClassName="p-0"
          >
            <div className="flex flex-wrap items-center gap-2 border-b border-line px-4 py-2.5">
              <Badge tone="outline">{selected.category}</Badge>
              <StatusBadge type="priority" status={selected.priority} />
              <span className="ml-auto font-mono text-[0.55rem] text-fg-subtle">Diperbarui {formatShortDate(selected.updatedAt)}</span>
            </div>
            <ul className="max-h-[380px] space-y-4 overflow-y-auto p-4">
              {selected.messages.map((message) => {
                const support = message.role === "support";
                return (
                  <li key={message.id} className={cn("flex gap-2.5", support && "flex-row-reverse")}>
                    <Avatar initials={message.author.split(" ").map((part) => part[0]).join("").slice(0, 2)} size="xs" accent={support ? "#D4A84A" : "#6f6a60"} />
                    <div className={cn("max-w-[85%] rounded-xl border px-3 py-2", support ? "border-gold-500/20 bg-gold-500/[0.06]" : "border-line bg-surface")}>
                      <p className="font-display text-[0.6rem] font-medium text-fg">{message.author}</p>
                      <p className="mt-1 text-[0.68rem] leading-relaxed text-fg-muted">{message.message}</p>
                      <p className="mt-1 font-mono text-[0.5rem] text-fg-subtle">
                        {new Date(message.createdAt).toLocaleString("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="border-t border-line p-3">
              <label htmlFor="reply" className="sr-only">Balasan</label>
              <textarea
                id="reply"
                value={reply}
                onChange={(event) => setReply(event.target.value)}
                rows={3}
                placeholder="Tulis balasan yang membantu dan jelas..."
                className="w-full resize-y rounded-lg border border-line bg-surface px-3 py-2 text-xs text-fg placeholder:text-fg-subtle focus:border-gold-500/60 focus:outline-none"
              />
              <div className="mt-2 flex items-center justify-between gap-2">
                <span className="flex items-center gap-1 font-mono text-[0.52rem] text-fg-subtle">
                  <MessageSquare className="size-3" /> Balasan masuk ke thread
                </span>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => toast.success("Tiket ditandai selesai")}>Tandai selesai</Button>
                  <Button size="sm" onClick={sendReply} disabled={!reply.trim()}><Send className="size-3.5" /> Kirim</Button>
                </div>
              </div>
            </div>
          </Panel>
        ) : (
          <EmptyState icon={LifeBuoy} title="Belum ada tiket" description="Tiket dari client akan muncul di sini." />
        )}
      </div>
    </div>
  );
}
