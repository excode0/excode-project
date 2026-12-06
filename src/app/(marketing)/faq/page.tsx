import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { FaqExplorer } from "@/components/marketing/faq-explorer";
import { buttonVariants } from "@/components/ui/button";
import { getFaqs } from "@/services/content";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Jawaban atas pertanyaan umum tentang produk digital, lisensi, layanan, pembayaran, dan pendampingan akademik Excode Project.",
};

export default async function FaqPage() {
  const faqs = await getFaqs();

  return (
    <div className="container-page pb-24 pt-10 md:pt-14">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />
      <div className="mt-6 grid gap-8 lg:grid-cols-[0.65fr_1.35fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="font-display text-[0.62rem] font-medium uppercase tracking-[0.3em] text-gold-400">FAQ</p>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-cream-50">
            Pertanyaan yang <span className="gold-text">sering muncul.</span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-fg-muted">
            Tidak menemukan jawaban yang kamu cari? Tim kami terbiasa menjelaskan hal teknis dengan bahasa
            yang bisa dipahami.
          </p>
          <Link href="/contact" className={buttonVariants({ variant: "outline", size: "sm", className: "mt-6" })}>
            Hubungi kami <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
        <FaqExplorer items={faqs} />
      </div>
    </div>
  );
}
