"use client";

import { useState } from "react";
import { Check, CreditCard, Globe, Mail, Moon, Palette, Plug, Save, Sun } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/ui/page-header";
import { Panel } from "@/components/dashboard/panel";
import { Button } from "@/components/ui/button";
import { Input, Field, Select } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { useUIStore } from "@/stores/ui";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "brand", label: "Brand", icon: Palette },
  { id: "seo", label: "SEO", icon: Globe },
  { id: "payment", label: "Payment", icon: CreditCard },
  { id: "email", label: "Email", icon: Mail },
  { id: "integrations", label: "Integrations", icon: Plug },
] as const;

export default function SettingsPage() {
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("brand");
  const theme = useUIStore((state) => state.dashboardTheme);
  const setTheme = useUIStore((state) => state.setDashboardTheme);
  const [emailNotif, setEmailNotif] = useState(true);
  const [orderNotif, setOrderNotif] = useState(true);

  return (
    <div>
      <PageHeader
        eyebrow="Pengaturan"
        title="Site Settings"
        description="Konfigurasi brand, SEO, pembayaran, email, dan integrasi."
        actions={<Button size="sm" onClick={() => toast.success("Pengaturan disimpan", { description: "Konfigurasi diperbarui (demo)." })}><Save className="size-3.5" /> Simpan</Button>}
      />

      <div className="mb-5 flex flex-wrap gap-1 rounded-xl border border-line bg-surface-2/50 p-1">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[0.68rem] transition-colors",
              tab === item.id ? "bg-elevated text-fg" : "text-fg-muted hover:text-fg",
            )}
          >
            <item.icon className="size-3.5" /> {item.label}
          </button>
        ))}
      </div>

      {tab === "brand" ? (
        <div className="grid gap-4 xl:grid-cols-2">
          <Panel title="Identitas brand" description="Nama, tagline, dan kontak resmi">
            <div className="space-y-3.5">
              <Field label="Nama situs" htmlFor="site-name"><Input id="site-name" defaultValue="Excode Project" /></Field>
              <Field label="Tagline" htmlFor="site-tagline"><Input id="site-tagline" defaultValue="BUILD • LEARN • INNOVATE" /></Field>
              <Field label="Email publik" htmlFor="site-email"><Input id="site-email" type="email" defaultValue="hello@excodeproject.com" /></Field>
              <Field label="Lokasi" htmlFor="site-location"><Input id="site-location" defaultValue="Yogyakarta, Indonesia" /></Field>
            </div>
          </Panel>
          <div className="space-y-4">
            <Panel title="Tampilan dashboard" description="Preferensi tema hanya untuk dashboard">
              <div className="grid gap-2 sm:grid-cols-2">
                {[
                  { id: "dark" as const, label: "Dark", icon: Moon },
                  { id: "light" as const, label: "Light", icon: Sun },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTheme(item.id)}
                    className={cn(
                      "flex items-center gap-2.5 rounded-xl border p-3 text-left transition-colors",
                      theme === item.id ? "border-gold-500/60 bg-gold-500/[0.06]" : "border-line bg-surface hover:border-line-strong",
                    )}
                  >
                    <span className={cn("grid size-9 place-items-center rounded-lg border", theme === item.id ? "border-gold-500/30 bg-gold-500/15 text-gold-300" : "border-line text-fg-muted")}>
                      <item.icon className="size-4" />
                    </span>
                    <div>
                      <p className="font-display text-xs font-semibold text-fg">{item.label}</p>
                      <p className="text-[0.6rem] text-fg-muted">{item.id === "dark" ? "Default Excode" : "Cream background"}</p>
                    </div>
                    {theme === item.id ? <Check className="ml-auto size-3.5 text-gold-400" /> : null}
                  </button>
                ))}
              </div>
            </Panel>
            <Panel title="Notifikasi" description="Preferensi komunikasi akun">
              <div className="space-y-4">
                <Switch checked={emailNotif} onCheckedChange={setEmailNotif} label="Email notifikasi" description="Ringkasan order dan project." />
                <Switch checked={orderNotif} onCheckedChange={setOrderNotif} label="Notifikasi order baru" description="Kirim email saat ada order masuk." />
              </div>
            </Panel>
          </div>
        </div>
      ) : null}

      {tab === "seo" ? (
        <div className="grid gap-4 xl:grid-cols-2">
          <Panel title="Metadata utama" description="Dipakai untuk homepage dan fallback">
            <div className="space-y-3.5">
              <Field label="Title template" htmlFor="seo-title"><Input id="seo-title" defaultValue="%s — Excode Project" /></Field>
              <Field label="Meta description" htmlFor="seo-desc"><Input id="seo-desc" defaultValue="Aset digital premium dan studio pengembangan project." /></Field>
              <Field label="Canonical domain" htmlFor="seo-domain"><Input id="seo-domain" defaultValue="https://excodeproject.com" /></Field>
              <Field label="OpenGraph image" htmlFor="seo-og"><Input id="seo-og" defaultValue="/brand/bg.png" /></Field>
            </div>
          </Panel>
          <Panel title="Preview hasil pencarian" description="Perkiraan tampilan di Google">
            <div className="rounded-xl border border-line bg-surface p-4">
              <p className="font-mono text-[0.55rem] text-success">excodeproject.com</p>
              <p className="mt-1 text-sm text-info">Excode Project — Build. Learn. Innovate.</p>
              <p className="mt-1 text-[0.65rem] leading-relaxed text-fg-muted">
                Marketplace aset digital premium dan studio pengembangan project. Source code, UI kit, desain,
                hingga pendampingan project & karya ilmiah.
              </p>
            </div>
            <div className="mt-4 space-y-3">
              <Switch checked label="Index halaman marketing" onCheckedChange={() => {}} />
              <Switch checked={false} label="Index dashboard" description="Direkomendasikan nonaktif." onCheckedChange={() => {}} />
              <Switch checked label="Sitemap otomatis" onCheckedChange={() => {}} />
            </div>
          </Panel>
        </div>
      ) : null}

      {tab === "payment" ? (
        <Panel title="Payment gateway" description="Metode yang tampil di checkout">
          <div className="grid gap-2 sm:grid-cols-2">
            {[
              { name: "QRIS", description: "Semua e-wallet & mobile banking", active: true },
              { name: "Virtual Account", description: "BCA, BNI, Mandiri, BRI", active: true },
              { name: "E-Wallet", description: "GoPay, OVO, DANA, ShopeePay", active: true },
              { name: "Transfer Bank", description: "Verifikasi manual", active: true },
              { name: "Kartu Kredit/Debit", description: "Visa, Mastercard, JCB", active: false },
              { name: "PayLater", description: "Segera hadir", active: false },
            ].map((method) => (
              <div key={method.name} className="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface px-3.5 py-3">
                <div>
                  <p className="font-display text-xs font-semibold text-fg">{method.name}</p>
                  <p className="mt-0.5 text-[0.6rem] text-fg-muted">{method.description}</p>
                </div>
                <Badge tone={method.active ? "success" : "neutral"}>{method.active ? "Aktif" : "Nonaktif"}</Badge>
              </div>
            ))}
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Field label="Midtrans server key" htmlFor="midtrans-key"><Input id="midtrans-key" type="password" defaultValue="SB-Mid-server-demo" /></Field>
            <Field label="Environment" htmlFor="midtrans-env"><Select id="midtrans-env" defaultValue="sandbox"><option value="sandbox">Sandbox</option><option value="production">Production</option></Select></Field>
          </div>
        </Panel>
      ) : null}

      {tab === "email" ? (
        <div className="grid gap-4 xl:grid-cols-2">
          <Panel title="SMTP" description="Pengiriman email transaksional">
            <div className="space-y-3.5">
              <Field label="Host" htmlFor="smtp-host"><Input id="smtp-host" defaultValue="smtp.excodeproject.com" /></Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Port" htmlFor="smtp-port"><Input id="smtp-port" defaultValue="587" /></Field>
                <Field label="Enkripsi" htmlFor="smtp-secure"><Select id="smtp-secure" defaultValue="tls"><option value="tls">TLS</option><option value="ssl">SSL</option></Select></Field>
              </div>
              <Field label="Dari alamat" htmlFor="smtp-from"><Input id="smtp-from" defaultValue="hello@excodeproject.com" /></Field>
              <Button size="sm" variant="outline" onClick={() => toast.success("Email uji dikirim (demo)")}>Kirim email uji</Button>
            </div>
          </Panel>
          <Panel title="Template email" description="Email yang tersedia">
            <ul className="space-y-2">
              {["Order confirmation", "Invoice & payment", "Project update", "Reset password", "Payout notification"].map((template) => (
                <li key={template} className="flex items-center justify-between rounded-lg border border-line bg-surface px-3 py-2.5">
                  <span className="text-[0.68rem] text-fg-muted">{template}</span>
                  <button type="button" onClick={() => toast.info("Edit template", { description: template })} className="text-[0.6rem] text-gold-400 hover:text-gold-300">Edit</button>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      ) : null}

      {tab === "integrations" ? (
        <Panel title="Integrations" description="Koneksi layanan pendukung">
          <div className="grid gap-2 sm:grid-cols-2">
            {[
              { name: "Supabase", description: "Database & auth", status: "Terhubung" },
              { name: "Midtrans", description: "Payment gateway", status: "Sandbox" },
              { name: "Resend", description: "Transactional email", status: "Terhubung" },
              { name: "Cloudflare R2", description: "File storage", status: "Belum" },
              { name: "Sentry", description: "Error monitoring", status: "Belum" },
              { name: "Google Analytics", description: "Analytics", status: "Terhubung" },
            ].map((integration) => (
              <div key={integration.name} className="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface px-3.5 py-3">
                <div>
                  <p className="font-display text-xs font-semibold text-fg">{integration.name}</p>
                  <p className="mt-0.5 text-[0.6rem] text-fg-muted">{integration.description}</p>
                </div>
                <Badge tone={integration.status === "Belum" ? "neutral" : "success"}>{integration.status}</Badge>
              </div>
            ))}
          </div>
          <p className="mt-4 font-mono text-[0.55rem] text-fg-subtle">Kredensial disimpan sebagai environment variables, bukan di database.</p>
        </Panel>
      ) : null}
    </div>
  );
}
