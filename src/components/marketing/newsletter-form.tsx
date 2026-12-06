"use client";

import { useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { newsletterSchema } from "@/types/schemas";
import { m } from "@/lib/messages";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const parsed = newsletterSchema.safeParse({ email });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message);
      return;
    }
    setError(undefined);
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    setLoading(false);
    setEmail("");
    toast.success("Berhasil berlangganan. Cek inbox untuk konfirmasi.");
  }

  return (
    <form onSubmit={onSubmit} className="w-full">
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="flex-1">
          <label htmlFor="newsletter-email" className="sr-only">
            Email
          </label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={m.footer.newsletterPlaceholder}
            aria-invalid={Boolean(error)}
            className="h-11 w-full rounded-lg border border-line bg-surface px-3.5 text-sm text-fg placeholder:text-fg-subtle focus:border-gold-500/60 focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="gold-gradient inline-flex h-11 items-center justify-center gap-2 rounded-lg px-4 font-display text-xs font-semibold tracking-wide text-ink-950 transition-all hover:brightness-110 disabled:opacity-60"
        >
          {loading ? <Loader2 className="size-3.5 animate-spin" /> : <ArrowRight className="size-3.5" />}
          {m.footer.subscribe}
        </button>
      </div>
      {error ? (
        <p role="alert" className="mt-1.5 text-xs text-danger">
          {error}
        </p>
      ) : null}
    </form>
  );
}
