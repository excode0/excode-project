import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LogoMark } from "@/components/brand/logo";

export default function NotFound() {
  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-page px-5 text-center">
      <div className="pointer-events-none absolute inset-0 radial-gold" />
      <div className="relative">
        <LogoMark className="mx-auto size-12" />
        <p className="mt-8 font-mono text-xs uppercase tracking-[0.3em] text-gold-500">Error 404</p>
        <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-cream-50 md:text-5xl">
          Halaman tidak ditemukan.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-fg-muted">
          Tautan yang kamu buka mungkin sudah dipindahkan atau tidak pernah ada. Mari kembali ke jalur yang benar.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-2 sm:flex-row">
          <Link href="/"><Button>Kembali ke beranda</Button></Link>
          <Link href="/collection"><Button variant="outline">Jelajahi collection</Button></Link>
        </div>
      </div>
    </div>
  );
}
