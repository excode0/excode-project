"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // INTEGRATION: kirim error ke layanan monitoring (mis. Sentry).
    console.error(error);
  }, [error]);

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-page px-5 text-center">
      <div className="pointer-events-none absolute inset-0 radial-gold" />
      <div className="relative max-w-md">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl border border-danger/30 bg-danger/10 text-danger">
          <AlertTriangle className="size-6" />
        </span>
        <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-cream-50">Ada yang tidak berjalan sesuai rencana.</h1>
        <p className="mt-3 text-sm leading-relaxed text-fg-muted">
          Terjadi kesalahan saat memuat halaman. Coba muat ulang; jika berlanjut, hubungi tim support kami.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-2 sm:flex-row">
          <Button onClick={reset}><RotateCcw className="size-4" /> Coba lagi</Button>
          <Link href="/" className={buttonVariants({ variant: "outline" })}>Ke beranda</Link>
        </div>
        {error.digest ? <p className="mt-5 font-mono text-[0.6rem] text-fg-subtle">Ref: {error.digest}</p> : null}
      </div>
    </div>
  );
}
