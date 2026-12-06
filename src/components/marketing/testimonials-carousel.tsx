"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Rating } from "@/components/ui/rating";
import type { Testimonial } from "@/types";

export function TestimonialsCarousel({ items }: { items: Testimonial[] }) {
  const [emblaRef, embla] = useEmblaCarousel({ align: "start", loop: true });

  return (
    <div>
      <div className="mb-6 flex justify-end gap-2">
        <button
          type="button"
          aria-label="Testimoni sebelumnya"
          onClick={() => embla?.scrollPrev()}
          className="grid size-10 place-items-center rounded-full border border-line text-fg-muted transition-colors hover:border-gold-500/50 hover:text-gold-300"
        >
          <ArrowLeft className="size-4" />
        </button>
        <button
          type="button"
          aria-label="Testimoni berikutnya"
          onClick={() => embla?.scrollNext()}
          className="grid size-10 place-items-center rounded-full border border-line text-fg-muted transition-colors hover:border-gold-500/50 hover:text-gold-300"
        >
          <ArrowRight className="size-4" />
        </button>
      </div>
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="-ml-4 flex touch-pan-y">
          {items.map((item) => (
            <div key={item.id} className="min-w-0 shrink-0 basis-full pl-4 md:basis-1/2 lg:basis-1/3">
              <figure className="flex h-full flex-col rounded-2xl border border-line bg-surface-2/60 p-6">
                <Quote className="size-6 text-gold-500/50" aria-hidden="true" />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-fg-muted">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <Rating value={item.rating} className="mt-5" />
                <figcaption className="mt-4 flex items-center gap-3 border-t border-line pt-4">
                  <Avatar initials={item.initials} size="sm" accent="#D4A84A" />
                  <div className="min-w-0">
                    <p className="truncate font-display text-xs font-semibold text-fg">{item.name}</p>
                    <p className="truncate font-mono text-[0.58rem] uppercase tracking-wider text-fg-subtle">
                      {item.role} · {item.company}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
