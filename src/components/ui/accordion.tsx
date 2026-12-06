import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export function Accordion({
  items,
  className,
  defaultOpen = -1,
}: {
  items: { question: string; answer: string }[];
  className?: string;
  defaultOpen?: number;
}) {
  return (
    <div className={cn("divide-y divide-line rounded-2xl border border-line bg-surface-2/60", className)}>
      {items.map((item, index) => (
        <details key={item.question} className="group" open={index === defaultOpen}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-left font-display text-sm font-medium text-fg transition-colors hover:text-gold-300 md:px-6 [&::-webkit-details-marker]:hidden">
            {item.question}
            <span className="grid size-7 shrink-0 place-items-center rounded-full border border-line text-fg-muted transition-transform duration-300 group-open:rotate-45 group-open:border-gold-500/50 group-open:text-gold-400">
              <Plus className="size-3.5" />
            </span>
          </summary>
          <div className="px-5 pb-5 text-sm leading-relaxed text-fg-muted md:px-6">{item.answer}</div>
        </details>
      ))}
    </div>
  );
}
