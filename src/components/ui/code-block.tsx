"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export function CodeBlock({
  code,
  language = "bash",
  filename,
  className,
}: {
  code: string;
  language?: string;
  filename?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success("Kode disalin ke clipboard");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Gagal menyalin kode");
    }
  }

  return (
    <div className={cn("overflow-hidden rounded-xl border border-line bg-ink-950", className)}>
      <div className="flex items-center justify-between border-b border-line px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="flex gap-1.5" aria-hidden="true">
            <i className="size-2 rounded-full bg-line-strong" />
            <i className="size-2 rounded-full bg-line-strong" />
            <i className="size-2 rounded-full bg-gold-500/70" />
          </span>
          <span className="font-mono text-[0.6rem] uppercase tracking-wider text-fg-subtle">
            {filename ?? language}
          </span>
        </div>
        <button
          type="button"
          onClick={copy}
          aria-label="Salin kode"
          className="inline-flex items-center gap-1.5 rounded-md border border-line px-2 py-1 font-mono text-[0.58rem] text-fg-muted transition-colors hover:border-gold-500/40 hover:text-gold-300"
        >
          {copied ? <Check className="size-3 text-success" /> : <Copy className="size-3" />}
          {copied ? "Tersalin" : "Salin"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-[0.72rem] leading-relaxed">
        <code className="font-mono text-cream-400">
          {code.split("\n").map((line, index) => (
            <span key={index} className="block">
              <span className="mr-4 inline-block w-4 select-none text-right text-fg-subtle/50">{index + 1}</span>
              <span className={line.trimStart().startsWith("#") ? "text-fg-subtle" : ""}>{line}</span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
