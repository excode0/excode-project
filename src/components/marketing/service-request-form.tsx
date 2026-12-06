"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Loader2,
  Send,
} from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input, Textarea, Field } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/switch";
import { FileDropzone } from "@/components/shared/file-dropzone";
import { serviceRequestSchema, type ServiceRequestValues } from "@/types/schemas";
import { formatIDR, formatDate } from "@/lib/format";
import type { ServiceDetail } from "@/types";
import { cn } from "@/lib/utils";

const steps = [
  { id: 1, title: "Layanan", description: "Pilih jenis & paket" },
  { id: 2, title: "Kebutuhan", description: "Detail project" },
  { id: 3, title: "Budget", description: "Anggaran & deadline" },
  { id: 4, title: "Kontak", description: "Data & lampiran" },
  { id: 5, title: "Review", description: "Periksa & kirim" },
];

const fieldsByStep: (keyof ServiceRequestValues)[][] = [
  ["service", "packageId"],
  ["title", "description"],
  ["budget", "deadline"],
  ["name", "email", "whatsapp", "agree"],
  [],
];

export function ServiceRequestForm({ services }: { services: ServiceDetail[] }) {
  const [step, setStep] = useState(1);
  const [success, setSuccess] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<ServiceRequestValues>({
    resolver: zodResolver(serviceRequestSchema),
    defaultValues: {
      service: services[0]?.slug ?? "",
      packageId: services[0]?.packages[0]?.id ?? "",
      title: "",
      description: "",
      budget: services[0]?.packages[0]?.price ?? 0,
      deadline: "",
      name: "",
      email: "",
      whatsapp: "",
      attachments: [],
      agree: true,
    },
    mode: "onBlur",
  });

  const values = watch();
  const selected = useMemo(
    () => services.find((service) => service.slug === values.service) ?? services[0],
    [services, values.service],
  );
  const selectedPackage = selected?.packages.find((item) => item.id === values.packageId) ?? selected?.packages[0];

  async function next() {
    const valid = await trigger(fieldsByStep[step - 1], { shouldFocus: true });
    if (!valid) return;
    setStep((value) => Math.min(5, value + 1));
  }

  async function onSubmit() {
    await new Promise((resolve) => setTimeout(resolve, 900));
    setSuccess(`EXC-REQ-${Math.floor(100000 + Math.random() * 899999)}`);
    toast.success("Request berhasil dikirim", { description: "Tim Excode akan menghubungimu dalam 1 hari kerja." });
  }

  if (success) {
    return (
      <div className="rounded-2xl border border-success/25 bg-success/[0.04] p-8 text-center md:p-12">
        <span className="mx-auto grid size-14 place-items-center rounded-full border border-success/30 bg-success/10 text-success">
          <CheckCircle2 className="size-7" />
        </span>
        <h3 className="mt-5 font-display text-2xl font-bold text-cream-50">Request terkirim</h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-fg-muted">
          Terima kasih, {values.name}. Tim kami akan meninjau kebutuhanmu dan menghubungi lewat WhatsApp
          dalam satu hari kerja dengan proposal awal.
        </p>
        <div className="mx-auto mt-6 max-w-sm rounded-xl border border-line bg-surface-2/70 p-4 text-left">
          <div className="flex items-center justify-between border-b border-line pb-2.5">
            <span className="font-mono text-[0.6rem] uppercase tracking-wider text-fg-subtle">Nomor request</span>
            <span className="font-mono text-sm font-semibold text-gold-300">{success}</span>
          </div>
          <dl className="mt-2.5 space-y-1.5 text-xs">
            <div className="flex justify-between gap-4"><dt className="text-fg-subtle">Layanan</dt><dd className="text-right text-fg">{selected.name}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-fg-subtle">Paket</dt><dd className="text-right text-fg">{selectedPackage?.name}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-fg-subtle">Budget</dt><dd className="text-right font-mono text-fg">{formatIDR(values.budget)}</dd></div>
          </dl>
        </div>
        <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
          <Link href="/dashboard" className={buttonVariants()}>Buka dashboard</Link>
          <button
            type="button"
            onClick={() => {
              setSuccess(null);
              setStep(1);
            }}
            className={buttonVariants({ variant: "outline" })}
          >
            Kirim request lain
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface-2/50">
      <div className="border-b border-line p-5 md:p-6">
        <ol className="grid grid-cols-5 gap-2">
          {steps.map((item) => {
            const done = step > item.id;
            const current = step === item.id;
            return (
              <li key={item.id} className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "grid size-6 shrink-0 place-items-center rounded-full border font-mono text-[0.6rem] transition-colors",
                      done
                        ? "border-gold-500 bg-gold-500 text-ink-950"
                        : current
                          ? "border-gold-500/60 bg-gold-500/10 text-gold-300"
                          : "border-line text-fg-subtle",
                    )}
                  >
                    {done ? <Check className="size-3" strokeWidth={3} /> : item.id}
                  </span>
                  <span className={cn("hidden text-[0.65rem] sm:block", current ? "text-fg" : "text-fg-subtle")}>
                    {item.title}
                  </span>
                </div>
                <span className={cn("h-0.5 rounded-full", done || current ? "gold-gradient" : "bg-line")} />
              </li>
            );
          })}
        </ol>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="p-5 md:p-6" noValidate>
        {step === 1 ? (
          <div className="space-y-5">
            <div>
              <h3 className="font-display text-lg font-semibold text-fg">Apa yang ingin kamu bangun?</h3>
              <p className="mt-1 text-xs text-fg-muted">Pilih layanan dan paket awal. Ruang lingkup dapat disesuaikan nanti.</p>
            </div>
            <div className="space-y-2">
              {services.map((service) => (
                <label
                  key={service.slug}
                  className={cn(
                    "flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors",
                    values.service === service.slug ? "border-gold-500/60 bg-gold-500/[0.05]" : "border-line bg-surface hover:border-line-strong",
                  )}
                >
                  <input
                    type="radio"
                    value={service.slug}
                    {...register("service", {
                      onChange: () => {
                        const detail = services.find((item) => item.slug === service.slug);
                        setValue("packageId", detail?.packages[0]?.id ?? "");
                        setValue("budget", detail?.packages[0]?.price ?? 0);
                      },
                    })}
                    className="mt-1 accent-gold-500"
                  />
                  <span className="min-w-0">
                    <span className="block font-display text-sm font-medium text-fg">{service.name}</span>
                    <span className="mt-0.5 block text-xs text-fg-muted">{service.hero}</span>
                  </span>
                  <span className="ml-auto shrink-0 font-mono text-[0.6rem] text-gold-500">
                    {formatIDR(service.startingPrice)}+
                  </span>
                </label>
              ))}
            </div>
            {errors.service ? <p className="text-xs text-danger">{errors.service.message}</p> : null}

            <Field label="Paket" htmlFor="packageId">
              <div className="grid gap-2 sm:grid-cols-3">
                {selected?.packages.map((pack) => (
                  <label
                    key={pack.id}
                    className={cn(
                      "cursor-pointer rounded-lg border p-3 text-left transition-colors",
                      values.packageId === pack.id ? "border-gold-500/60 bg-gold-500/[0.06]" : "border-line bg-surface hover:border-line-strong",
                    )}
                  >
                    <input
                      type="radio"
                      value={pack.id}
                      {...register("packageId", {
                        onChange: () => setValue("budget", pack.price),
                      })}
                      className="sr-only"
                    />
                    <span className="flex items-center justify-between">
                      <span className="font-display text-xs font-semibold text-fg">{pack.name}</span>
                      {pack.popular ? <span className="rounded-full bg-gold-500/15 px-1.5 py-0.5 font-mono text-[0.5rem] text-gold-300">Populer</span> : null}
                    </span>
                    <span className="mt-1 block font-mono text-[0.65rem] text-gold-300">{formatIDR(pack.price)}</span>
                    <span className="mt-1 block text-[0.6rem] text-fg-subtle">{pack.timeline}</span>
                  </label>
                ))}
              </div>
            </Field>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="space-y-5">
            <div>
              <h3 className="font-display text-lg font-semibold text-fg">Ceritakan kebutuhanmu</h3>
              <p className="mt-1 text-xs text-fg-muted">Semakin jelas konteksnya, semakin akurat estimasi yang kami berikan.</p>
            </div>
            <Field label="Judul project" htmlFor="title" error={errors.title?.message} required>
              <Input id="title" placeholder="Contoh: Website company profile dengan blog" {...register("title")} aria-invalid={Boolean(errors.title)} />
            </Field>
            <Field
              label="Detail kebutuhan"
              htmlFor="description"
              error={errors.description?.message}
              hint="Sertakan tujuan, fitur utama, referensi, dan hal yang wajib ada."
              required
            >
              <Textarea
                id="description"
                rows={7}
                placeholder="Kami membutuhkan website untuk menampilkan katalog produk, artikel blog, dan form kontak. Target rilis awal bulan depan..."
                {...register("description")}
                aria-invalid={Boolean(errors.description)}
              />
            </Field>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="space-y-5">
            <div>
              <h3 className="font-display text-lg font-semibold text-fg">Budget & target waktu</h3>
              <p className="mt-1 text-xs text-fg-muted">Range ini membantu kami menyesuaikan ruang lingkup tanpa mengorbankan kualitas.</p>
            </div>
            <Field label="Perkiraan budget (IDR)" htmlFor="budget" error={errors.budget?.message} required>
              <Input
                id="budget"
                type="number"
                min={500_000}
                step={100_000}
                {...register("budget", { valueAsNumber: true })}
                aria-invalid={Boolean(errors.budget)}
              />
            </Field>
            <div className="flex flex-wrap gap-1.5">
              {[selectedPackage?.price ?? 1_500_000, 5_000_000, 10_000_000, 20_000_000].map((amount) => (
                <button
                  key={amount}
                  type="button"
                  onClick={() => setValue("budget", amount, { shouldValidate: true })}
                  className={cn(
                    "rounded-full border px-2.5 py-1 font-mono text-[0.62rem] transition-colors",
                    values.budget === amount
                      ? "border-gold-500/50 bg-gold-500/10 text-gold-300"
                      : "border-line text-fg-muted hover:text-fg",
                  )}
                >
                  {formatIDR(amount)}
                </button>
              ))}
            </div>
            <Field
              label="Target deadline"
              htmlFor="deadline"
              error={errors.deadline?.message}
              hint="Kami akan mengonfirmasi apakah timeline ini realistis."
              required
            >
              <div className="relative">
                <Calendar className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-fg-subtle" />
                <Input
                  id="deadline"
                  type="date"
                  min={new Date().toISOString().slice(0, 10)}
                  className="pl-9"
                  {...register("deadline")}
                  aria-invalid={Boolean(errors.deadline)}
                />
              </div>
            </Field>
          </div>
        ) : null}

        {step === 4 ? (
          <div className="space-y-5">
            <div>
              <h3 className="font-display text-lg font-semibold text-fg">Bagaimana kami menghubungimu?</h3>
              <p className="mt-1 text-xs text-fg-muted">Kami hanya memakai data ini untuk menindaklanjuti request-mu.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Nama lengkap" htmlFor="name" error={errors.name?.message} required>
                <Input id="name" placeholder="Nama kamu" {...register("name")} aria-invalid={Boolean(errors.name)} />
              </Field>
              <Field label="Email" htmlFor="email" error={errors.email?.message} required>
                <Input id="email" type="email" placeholder="nama@email.com" {...register("email")} aria-invalid={Boolean(errors.email)} />
              </Field>
            </div>
            <Field label="Nomor WhatsApp" htmlFor="whatsapp" error={errors.whatsapp?.message} required>
              <Input id="whatsapp" placeholder="0812 3456 7890" {...register("whatsapp")} aria-invalid={Boolean(errors.whatsapp)} />
            </Field>
            <Field label="Lampiran pendukung" hint="Opsional. Brief, referensi desain, atau dokumen pendukung.">
              <FileDropzone
                files={values.attachments ?? []}
                onChange={(files) => setValue("attachments", files, { shouldValidate: true })}
              />
            </Field>
            <div>
              <Checkbox
                checked={values.agree === true}
                onChange={(checked) => setValue("agree", checked as true, { shouldValidate: true })}
                label="Saya menyetujui kebijakan layanan dan pemrosesan data sesuai kebijakan privasi."
              />
              {errors.agree ? <p className="mt-1 text-xs text-danger">{errors.agree.message}</p> : null}
            </div>
          </div>
        ) : null}

        {step === 5 ? (
          <div className="space-y-5">
            <div>
              <h3 className="font-display text-lg font-semibold text-fg">Periksa kembali request-mu</h3>
              <p className="mt-1 text-xs text-fg-muted">Pastikan detail sudah benar sebelum dikirim.</p>
            </div>
            <dl className="divide-y divide-line rounded-xl border border-line">
              {[
                ["Layanan", selected?.name ?? "-"],
                ["Paket", `${selectedPackage?.name ?? "-"} · ${selectedPackage?.timeline ?? "-"}`],
                ["Judul project", values.title || "-"],
                ["Detail", values.description || "-"],
                ["Budget", values.budget ? formatIDR(values.budget) : "-"],
                ["Deadline", values.deadline ? formatDate(values.deadline) : "-"],
                ["Kontak", `${values.name || "-"} · ${values.email || "-"} · ${values.whatsapp || "-"}`],
                ["Lampiran", values.attachments?.length ? values.attachments.join(", ") : "Tidak ada"],
              ].map(([label, value]) => (
                <div key={label} className="grid gap-1 px-4 py-3 sm:grid-cols-[140px_1fr]">
                  <dt className="font-mono text-[0.6rem] uppercase tracking-wider text-fg-subtle">{label}</dt>
                  <dd className="text-xs leading-relaxed text-fg">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="flex items-start gap-2 rounded-lg border border-line bg-surface px-3 py-2.5 text-[0.68rem] text-fg-muted">
              <ClipboardCheck className="mt-0.5 size-3.5 shrink-0 text-gold-500" />
              Setelah dikirim, tim kami akan memverifikasi kebutuhan dan mengirim proposal awal. Tidak ada biaya
              sebelum proposal disetujui.
            </p>
          </div>
        ) : null}

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-5">
          <button
            type="button"
            onClick={() => setStep((value) => Math.max(1, value - 1))}
            disabled={step === 1}
            className={buttonVariants({ variant: "ghost", size: "sm" })}
          >
            <ArrowLeft className="size-3.5" /> Kembali
          </button>
          {step < 5 ? (
            <Button type="button" onClick={next} size="sm">
              Lanjut <ArrowRight className="size-3.5" />
            </Button>
          ) : (
            <Button type="submit" size="sm" disabled={isSubmitting}>
              {isSubmitting ? <Loader2 className="size-3.5 animate-spin" /> : <Send className="size-3.5" />}
              {isSubmitting ? "Mengirim..." : "Kirim request"}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
