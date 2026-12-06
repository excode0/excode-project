import Link from "next/link";
import { FileText } from "lucide-react";
import type { LegalDocument as LegalDoc } from "@/lib/legal";

export function LegalDocumentView({ doc }: { doc: LegalDoc }) {
  return (
    <article className="min-w-0">
      <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-gold-500">Legal</p>
      <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-cream-50">{doc.title}</h1>
      <p className="mt-1.5 font-mono text-[0.6rem] text-fg-subtle">Terakhir diperbarui {doc.updated}</p>
      <p className="mt-5 max-w-2xl text-sm leading-relaxed text-fg-muted">{doc.intro}</p>

      <nav aria-label="Daftar isi" className="mt-7 rounded-xl border border-line bg-surface-2/50 p-4 lg:hidden">
        <p className="font-mono text-[0.55rem] uppercase tracking-wider text-fg-subtle">Daftar isi</p>
        <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
          {doc.sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`} className="text-xs text-fg-muted hover:text-gold-300">
                {section.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-8 space-y-8">
        {doc.sections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-24">
            <h2 className="font-display text-lg font-semibold text-fg">{section.title}</h2>
            {section.paragraphs.map((paragraph, index) => (
              <p key={index} className="mt-2.5 text-sm leading-[1.8] text-fg-muted">
                {paragraph}
              </p>
            ))}
            {section.bullets?.length ? (
              <ul className="mt-3 space-y-1.5">
                {section.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2 text-sm leading-relaxed text-fg-muted">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-gold-500" />
                    {bullet}
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </div>

      <div className="mt-10 flex flex-col gap-3 rounded-xl border border-line bg-surface-2/60 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <FileText className="mt-0.5 size-4 shrink-0 text-gold-500" />
          <div>
            <p className="font-display text-xs font-semibold text-fg">Ada pertanyaan tentang dokumen ini?</p>
            <p className="mt-0.5 text-[0.68rem] text-fg-muted">Tim kami dapat menjelaskan bagian yang belum jelas.</p>
          </div>
        </div>
        <Link href="/contact" className="text-xs text-gold-400 hover:text-gold-300">
          Hubungi kami →
        </Link>
      </div>
    </article>
  );
}
