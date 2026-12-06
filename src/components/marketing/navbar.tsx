"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { useCart } from "@/stores/cart";
import { useCommand } from "@/components/shared/command-provider";
import { marketingNav } from "@/lib/nav";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useHydrated } from "@/hooks/use-hydrated";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const mounted = useHydrated();
  const scrolled = useSyncExternalStore(
    (callback) => {
      window.addEventListener("scroll", callback, { passive: true });
      return () => window.removeEventListener("scroll", callback);
    },
    () => window.scrollY > 12,
    () => false,
  );
  const count = useCart((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));
  const setCartOpen = useCart((state) => state.setOpen);
  const { setOpen: setCommandOpen } = useCommand();

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full border-b transition-all duration-300",
          scrolled
            ? "border-line/80 bg-ink-950/80 backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="container-page flex h-18 items-center justify-between gap-4">
          <Link href="/" className="shrink-0 transition-transform duration-300 hover:scale-[1.02]" aria-label="Excode Project — Home">
            <Logo />
          </Link>

          <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
            {marketingNav.map((item) => {
              const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative rounded-md px-3 py-2 font-display text-[0.8rem] tracking-wide transition-colors",
                    active ? "text-cream-50" : "text-fg-muted hover:text-cream-100",
                  )}
                >
                  {item.label}
                  {active ? (
                    <span className="absolute inset-x-3 -bottom-0.5 h-px gold-gradient" />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label="Cari (⌘K)"
              className="hidden h-9 items-center gap-2 rounded-lg border border-line px-2.5 text-xs text-fg-subtle transition-colors hover:border-gold-500/40 hover:text-fg md:flex"
            >
              <Search className="size-3.5" />
              <span>Cari</span>
              <kbd className="rounded border border-line px-1 py-0.5 font-mono text-[0.58rem]">⌘K</kbd>
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Buka keranjang, ${count} item`}
              className="relative grid size-9 place-items-center rounded-lg border border-transparent text-fg-muted transition-colors hover:border-line hover:text-fg"
            >
              <ShoppingBag className="size-4.5" />
              {mounted && count > 0 ? (
                <span className="absolute -top-0.5 -right-0.5 grid size-4 place-items-center rounded-full gold-gradient font-mono text-[0.55rem] font-bold text-ink-950">
                  {count > 9 ? "9+" : count}
                </span>
              ) : null}
            </button>

            <Link
              href="/login"
              className="hidden h-9 items-center rounded-lg px-3 font-display text-xs tracking-wide text-fg-muted transition-colors hover:text-cream-50 sm:flex"
            >
              Masuk
            </Link>
            <Link
              href="/dashboard"
              className={buttonVariants({ size: "sm", className: "hidden sm:inline-flex" })}
            >
              Dashboard
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Buka menu"
              aria-expanded={mobileOpen}
              className="grid size-9 place-items-center rounded-lg border border-line text-fg lg:hidden"
            >
              <Menu className="size-4.5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex flex-col bg-ink-950 lg:hidden"
          >
            <div className="pointer-events-none absolute inset-0 radial-gold" />
            <div className="container-page relative flex h-18 items-center justify-between">
              <Logo />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Tutup menu"
                className="grid size-10 place-items-center rounded-full border border-line text-fg"
              >
                <X className="size-5" />
              </button>
            </div>
            <nav aria-label="Navigasi mobile" className="container-page relative flex flex-1 flex-col justify-center gap-1 pb-20">
              {marketingNav.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + index * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between border-b border-line/60 py-4 font-display text-2xl font-semibold text-cream-50"
                  >
                    {item.label}
                    <span className="font-mono text-[0.6rem] text-gold-500">0{index + 1}</span>
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.4 }}
                className="mt-8 flex gap-3"
              >
                <Link href="/login" className={buttonVariants({ variant: "outline", className: "flex-1" })}>
                  Masuk
                </Link>
                <Link href="/dashboard" className={buttonVariants({ className: "flex-1" })}>
                  Dashboard
                </Link>
              </motion.div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55 }}
                className="mt-8 font-display text-[0.6rem] uppercase tracking-[0.35em] text-fg-subtle"
              >
                Build · Learn · Innovate
              </motion.p>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
