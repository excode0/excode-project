"use client";

import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/marketing/product-card";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";

export function FeaturedCarousel({ products }: { products: Product[] }) {
  const [emblaRef, embla] = useEmblaCarousel({ align: "start", loop: false, containScroll: "trimSnaps" });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  useEffect(() => {
    if (!embla) return;
    const update = () => {
      setCanPrev(embla.canScrollPrev());
      setCanNext(embla.canScrollNext());
    };
    embla.on("select", update).on("reInit", update);
    return () => {
      embla.off("select", update).off("reInit", update);
    };
  }, [embla]);

  return (
    <div>
      <div className="mb-6 flex justify-end gap-2">
        <button
          type="button"
          aria-label="Sebelumnya"
          disabled={!canPrev}
          onClick={() => embla?.scrollPrev()}
          className={cn(
            "grid size-10 place-items-center rounded-full border border-line text-fg-muted transition-colors hover:border-gold-500/50 hover:text-gold-300 disabled:opacity-30",
          )}
        >
          <ArrowLeft className="size-4" />
        </button>
        <button
          type="button"
          aria-label="Berikutnya"
          disabled={!canNext}
          onClick={() => embla?.scrollNext()}
          className="grid size-10 place-items-center rounded-full border border-line text-fg-muted transition-colors hover:border-gold-500/50 hover:text-gold-300 disabled:opacity-30"
        >
          <ArrowRight className="size-4" />
        </button>
      </div>
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="-ml-4 flex touch-pan-y">
          {products.map((product) => (
            <div key={product.id} className="min-w-0 shrink-0 basis-[85%] pl-4 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4">
              <ProductCard product={product} className="h-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
