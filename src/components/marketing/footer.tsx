import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { socialIconMap } from "@/components/brand/social-icons";
import { Logo } from "@/components/brand/logo";
import { NewsletterForm } from "@/components/marketing/newsletter-form";
import { footerNav } from "@/lib/nav";
import { SITE } from "@/lib/constants";
import { m } from "@/lib/messages";

const socialIcons = socialIconMap;

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-line bg-ink-900">
      <div className="pointer-events-none absolute inset-0 radial-gold opacity-60" />
      <div className="container-page relative py-14 md:py-18">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-sm leading-relaxed text-fg-muted">{SITE.description}</p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {Object.entries(socialIcons).map(([label, Icon]) => (
                <a
                  key={label}
                  href={label === "Instagram" ? SITE.instagram : label === "Telegram" ? SITE.telegram : label === "GitHub" ? SITE.github : SITE.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="grid size-9 place-items-center rounded-lg border border-line text-fg-muted transition-colors hover:border-gold-500/40 hover:text-gold-300"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
            <div className="mt-6 space-y-2.5 text-xs text-fg-muted">
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 transition-colors hover:text-gold-300">
                <Mail className="size-3.5 text-gold-500" /> {SITE.email}
              </a>
              <p className="flex items-center gap-2">
                <MapPin className="size-3.5 text-gold-500" /> {SITE.location}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerNav.map((group) => (
              <div key={group.title}>
                <h3 className="font-display text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-gold-400">
                  {group.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="text-xs text-fg-muted transition-colors hover:text-cream-50">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 rounded-2xl border border-line bg-surface-2/60 p-5 md:grid-cols-[1fr_1.1fr] md:items-center md:p-6">
          <div>
            <p className="font-display text-sm font-semibold text-fg">Insight bulanan Excode</p>
            <p className="mt-1 text-xs text-fg-muted">{m.footer.newsletter}</p>
          </div>
          <NewsletterForm />
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[0.62rem] uppercase tracking-wider text-fg-subtle">
            © {SITE.copyrightYear} Excode Project. {m.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {["QRIS", "BCA", "BNI", "Mandiri", "GoPay", "OVO", "Visa"].map((method) => (
              <span
                key={method}
                className="rounded border border-line bg-surface px-2 py-1 font-mono text-[0.55rem] uppercase tracking-wider text-fg-subtle"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
