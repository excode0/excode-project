import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { AUTH_LAYOUT } from "@/lib/auth-constants";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[1.05fr_0.95fr]">
      <aside className="relative hidden overflow-hidden border-r border-line bg-ink-900 p-10 lg:flex lg:flex-col lg:justify-between">
        <div className="absolute inset-0 radial-gold" aria-hidden="true" />
        <div className="absolute inset-0 noise opacity-30" aria-hidden="true" />

        <div className="relative">
          <Link href="/" aria-label="Kembali ke beranda">
            <Logo />
          </Link>
        </div>

        <div className="relative">
          <div className="relative mb-10 h-40 w-52" aria-hidden="true">
            {[0, 1, 2].map((index) => (
              <span
                key={index}
                className="absolute left-0 h-8 w-full origin-left -skew-x-12 rounded-sm"
                style={{
                  top: `${index * 38}px`,
                  width: `${index === 1 ? "78%" : "100%"}`,
                  marginLeft: `${index === 1 ? "18%" : index === 2 ? "8%" : "0"}`,
                  background:
                    index === 0
                      ? "linear-gradient(135deg,#FBF8F1,#E9DFC9)"
                      : index === 1
                        ? "linear-gradient(135deg,#F1D58D,#D4A84A)"
                        : "linear-gradient(135deg,#D4A84A,#8A6A28)",
                  opacity: 0.9,
                }}
              />
            ))}
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-900 to-transparent" />
          </div>
          <p className="font-display text-[0.62rem] font-medium uppercase tracking-[0.35em] text-gold-400">
            {AUTH_LAYOUT.tagline}
          </p>
          <h2 className="mt-4 max-w-sm font-display text-3xl font-bold leading-tight text-cream-50">
            Aset digital premium dan studio yang tumbuh bersama kamu.
          </h2>
          <ul className="mt-7 space-y-2.5">
            {AUTH_LAYOUT.points.map((point) => (
              <li key={point} className="flex items-center gap-2.5 text-sm text-fg-muted">
                <span className="grid size-5 place-items-center rounded-full border border-gold-500/30 bg-gold-500/10 text-gold-400">
                  <Check className="size-3" />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative font-mono text-[0.6rem] uppercase tracking-[0.2em] text-fg-subtle">
          © 2026 Excode Project
        </p>
      </aside>

      <main id="main-content" className="flex flex-col">
        <div className="flex items-center justify-between p-5 lg:justify-end">
          <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-fg-muted transition-colors hover:text-gold-300">
            <ArrowLeft className="size-3.5" /> Ke beranda
          </Link>
          <span className="font-mono text-[0.6rem] uppercase tracking-wider text-fg-subtle lg:hidden">Excode Project</span>
        </div>
        <div className="flex flex-1 items-center justify-center px-5 pb-16 pt-4">
          <div className="w-full max-w-sm">{children}</div>
        </div>
      </main>
    </div>
  );
}
