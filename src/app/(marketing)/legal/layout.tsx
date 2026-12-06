import Link from "next/link";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { legalDocuments } from "@/lib/legal";

const docs = Object.values(legalDocuments);

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container-page pb-24 pt-10 md:pt-14">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Legal" }]} />
      <div className="mt-6 grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-14">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-fg-subtle">Dokumen</p>
          <nav aria-label="Dokumen legal" className="mt-3 space-y-1">
            {docs.map((doc) => (
              <Link
                key={doc.slug}
                href={`/legal/${doc.slug}`}
                className="block rounded-lg border border-transparent px-3 py-2 text-xs text-fg-muted transition-colors hover:border-line hover:bg-surface-2/60 hover:text-fg"
              >
                {doc.title}
              </Link>
            ))}
          </nav>
          <div className="mt-5 rounded-xl border border-line bg-surface-2/50 p-3.5">
            <p className="font-mono text-[0.55rem] uppercase tracking-wider text-fg-subtle">Bantuan</p>
            <p className="mt-1.5 text-[0.68rem] leading-relaxed text-fg-muted">
              Butuh penjelasan lebih lanjut?
            </p>
            <Link href="/contact" className="mt-2 inline-block text-xs text-gold-400 hover:text-gold-300">
              Hubungi kami →
            </Link>
          </div>
        </aside>
        <div>{children}</div>
      </div>
    </div>
  );
}
