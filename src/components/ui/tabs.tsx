"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export function Tabs({
  tabs,
  defaultValue,
  className,
}: {
  tabs: { id: string; label: string; content: React.ReactNode; badge?: string }[];
  defaultValue?: string;
  className?: string;
}) {
  const [active, setActive] = useState(defaultValue ?? tabs[0]?.id);
  const current = tabs.find((tab) => tab.id === active) ?? tabs[0];

  return (
    <div className={className}>
      <div role="tablist" className="scrollbar-none flex gap-1 overflow-x-auto border-b border-line">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={active === tab.id}
            aria-controls={`panel-${tab.id}`}
            id={`tab-${tab.id}`}
            onClick={() => setActive(tab.id)}
            className={cn(
              "relative shrink-0 px-4 py-3 font-display text-sm tracking-wide transition-colors",
              active === tab.id ? "text-fg" : "text-fg-muted hover:text-fg",
            )}
          >
            <span className="flex items-center gap-2">
              {tab.label}
              {tab.badge ? (
                <span className="rounded-full bg-elevated px-1.5 py-0.5 font-mono text-[0.6rem] text-fg-muted">
                  {tab.badge}
                </span>
              ) : null}
            </span>
            {active === tab.id ? (
              <motion.span
                layoutId="tab-indicator"
                className="absolute inset-x-2 -bottom-px h-0.5 gold-gradient"
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              />
            ) : null}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`panel-${current.id}`} aria-labelledby={`tab-${current.id}`} className="pt-6">
        {current.content}
      </div>
    </div>
  );
}
