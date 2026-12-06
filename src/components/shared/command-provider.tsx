"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  FileText,
  LayoutGrid,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { marketingNav } from "@/lib/nav";
import { PRODUCT_CATEGORY_LABELS } from "@/lib/messages";
import { serviceDetails } from "@/mocks/content";
import { products } from "@/mocks/products";

type CommandContextValue = { open: boolean; setOpen: (open: boolean) => void };
const CommandContext = createContext<CommandContextValue>({ open: false, setOpen: () => {} });

export function useCommand() {
  return useContext(CommandContext);
}

export function CommandProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const navigate = useCallback(
    (href: string) => {
      setOpen(false);
      router.push(href);
    },
    [router],
  );

  const topProducts = useMemo(() => [...products].sort((a, b) => b.sold - a.sold).slice(0, 6), []);

  return (
    <CommandContext.Provider value={{ open, setOpen }}>
      {children}
      <AnimatePresence>
        {open ? (
          <div className="fixed inset-0 z-100">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-ink-950/85 backdrop-blur-md"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto mt-[10vh] w-[calc(100%-2rem)] max-w-xl overflow-hidden rounded-2xl border border-gold-500/25 bg-surface shadow-2xl"
            >
              <Command label="Pencarian global" className="text-fg">
                <div className="flex items-center gap-3 border-b border-line px-4">
                  <Search className="size-4 shrink-0 text-gold-400" />
                  <Command.Input
                    autoFocus
                    placeholder="Cari produk, layanan, atau halaman..."
                    className="h-14 w-full bg-transparent text-sm text-fg outline-none placeholder:text-fg-subtle"
                  />
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Tutup pencarian"
                    className="grid size-7 place-items-center rounded-md border border-line text-fg-subtle hover:text-fg"
                  >
                    <X className="size-3.5" />
                  </button>
                </div>
                <Command.List className="max-h-[52vh] overflow-y-auto p-2">
                  <Command.Empty className="px-4 py-10 text-center text-sm text-fg-muted">
                    Tidak ada hasil. Coba kata kunci lain.
                  </Command.Empty>

                  <Command.Group heading="Halaman" className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[0.6rem] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-widest [&_[cmdk-group-heading]]:text-fg-subtle">
                    {marketingNav.map((item) => (
                      <Command.Item
                        key={item.href}
                        value={`halaman ${item.label}`}
                        onSelect={() => navigate(item.href)}
                        className="flex cursor-pointer items-center gap-3 rounded-lg px-2.5 py-2.5 text-sm text-fg-muted data-[selected=true]:bg-elevated data-[selected=true]:text-fg"
                      >
                        <LayoutGrid className="size-4 text-gold-500/80" />
                        {item.label}
                        <ArrowRight className="ml-auto size-3.5 opacity-0 [[data-selected=true]_&]:opacity-100" />
                      </Command.Item>
                    ))}
                  </Command.Group>

                  <Command.Group heading="Produk terlaris" className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[0.6rem] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-widest [&_[cmdk-group-heading]]:text-fg-subtle">
                    {topProducts.map((product) => (
                      <Command.Item
                        key={product.id}
                        value={`produk ${product.name} ${PRODUCT_CATEGORY_LABELS[product.category]}`}
                        onSelect={() => navigate(`/collection/${product.slug}`)}
                        className="flex cursor-pointer items-center gap-3 rounded-lg px-2.5 py-2.5 text-sm text-fg-muted data-[selected=true]:bg-elevated data-[selected=true]:text-fg"
                      >
                        <FileText className="size-4 text-gold-500/80" />
                        <span className="min-w-0 flex-1 truncate">{product.name}</span>
                        <span className="font-mono text-[0.62rem] text-fg-subtle">
                          {product.price === 0 ? "Gratis" : `Rp${(product.price / 1000).toFixed(0)}K`}
                        </span>
                      </Command.Item>
                    ))}
                  </Command.Group>

                  <Command.Group heading="Layanan" className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[0.6rem] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-widest [&_[cmdk-group-heading]]:text-fg-subtle">
                    {serviceDetails.map((service) => (
                      <Command.Item
                        key={service.slug}
                        value={`layanan ${service.name}`}
                        onSelect={() => navigate(`/services/${service.slug}`)}
                        className="flex cursor-pointer items-center gap-3 rounded-lg px-2.5 py-2.5 text-sm text-fg-muted data-[selected=true]:bg-elevated data-[selected=true]:text-fg"
                      >
                        <Sparkles className="size-4 text-gold-500/80" />
                        {service.name}
                      </Command.Item>
                    ))}
                  </Command.Group>
                </Command.List>
                <div className="flex items-center justify-between border-t border-line px-4 py-2.5 font-mono text-[0.6rem] text-fg-subtle">
                  <span>Excode Command</span>
                  <span className="flex items-center gap-1.5">
                    <kbd className="rounded border border-line px-1.5 py-0.5">↑↓</kbd> navigasi
                    <kbd className="rounded border border-line px-1.5 py-0.5">esc</kbd> tutup
                  </span>
                </div>
              </Command>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </CommandContext.Provider>
  );
}
