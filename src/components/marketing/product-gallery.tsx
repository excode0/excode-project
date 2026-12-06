"use client";

import { useRef, useState } from "react";
import { Expand, Maximize2 } from "lucide-react";
import { ProductArt } from "@/components/marketing/product-art";
import type { CategorySlug } from "@/lib/constants";
import { cn } from "@/lib/utils";

const views = ["Main preview", "Detail", "Alternate", "Preview 4"];

export function ProductGallery({
  slug,
  category,
  name,
}: {
  slug: string;
  category: CategorySlug;
  name: string;
}) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const frame = useRef<HTMLDivElement>(null);

  return (
    <div>
      <div
        ref={frame}
        className="group relative overflow-hidden rounded-2xl border border-line bg-ink-900"
        onMouseMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          setOrigin({
            x: ((event.clientX - rect.left) / rect.width) * 100,
            y: ((event.clientY - rect.top) / rect.height) * 100,
          });
        }}
        onMouseLeave={() => setZoom(false)}
        onClick={() => setZoom((value) => !value)}
        role="button"
        tabIndex={0}
        aria-label={`${name} — perbesar preview`}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") setZoom((value) => !value);
        }}
      >
        <div
          className={cn("transition-transform duration-300", zoom ? "scale-[1.8]" : "scale-100")}
          style={{ transformOrigin: `${origin.x}% ${origin.y}%` }}
        >
          <ProductArt
            seed={`${slug}-${active}`}
            category={category}
            className="aspect-[4/3] w-full"
            label={views[active]}
          />
        </div>
        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md bg-ink-950/70 px-2 py-1 font-mono text-[0.58rem] uppercase tracking-wider text-cream-100 backdrop-blur">
          {zoom ? <Maximize2 className="size-3" /> : <Expand className="size-3" />}
          {zoom ? "Klik untuk reset" : "Klik untuk zoom"}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-2">
        {views.map((view, index) => (
          <button
            key={view}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`Lihat ${view}`}
            aria-pressed={active === index}
            className={cn(
              "overflow-hidden rounded-lg border transition-all",
              active === index ? "border-gold-500/70 ring-1 ring-gold-500/30" : "border-line opacity-70 hover:opacity-100",
            )}
          >
            <ProductArt seed={`${slug}-${index}`} category={category} compact className="aspect-[4/3]" />
          </button>
        ))}
      </div>
    </div>
  );
}
