"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Field, Select } from "@/components/ui/input";
import { contactSchema, type ContactValues } from "@/types/schemas";
import { toast } from "sonner";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", topic: "", message: "" },
  });

  async function onSubmit(values: ContactValues) {
    await new Promise((resolve) => setTimeout(resolve, 800));
    toast.success("Pesan terkirim", { description: `Terima kasih, ${values.name}. Kami balas dalam 1 hari kerja.` });
    setSent(true);
    reset();
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-success/25 bg-success/[0.04] p-10 text-center">
        <span className="grid size-12 place-items-center rounded-full border border-success/30 bg-success/10 text-success">
          <CheckCircle2 className="size-6" />
        </span>
        <h3 className="mt-4 font-display text-xl font-bold text-cream-50">Pesan terkirim</h3>
        <p className="mt-2 max-w-sm text-sm text-fg-muted">
          Kami sudah menerima pesanmu. Tim Excode akan merespons melalui email pada hari kerja berikutnya.
        </p>
        <Button variant="outline" className="mt-5" onClick={() => setSent(false)}>
          Kirim pesan lain
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4 rounded-2xl border border-line bg-surface-2/50 p-5 md:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Nama lengkap" htmlFor="contact-name" error={errors.name?.message} required>
          <Input id="contact-name" placeholder="Nama kamu" {...register("name")} aria-invalid={Boolean(errors.name)} />
        </Field>
        <Field label="Email" htmlFor="contact-email" error={errors.email?.message} required>
          <Input id="contact-email" type="email" placeholder="nama@email.com" {...register("email")} aria-invalid={Boolean(errors.email)} />
        </Field>
      </div>
      <Field label="Topik" htmlFor="contact-topic" error={errors.topic?.message} required>
        <Select id="contact-topic" {...register("topic")} aria-invalid={Boolean(errors.topic)}>
          <option value="">Pilih topik</option>
          <option value="produk">Pertanyaan produk</option>
          <option value="project">Request project</option>
          <option value="akademik">Pendampingan akademik</option>
          <option value="kemitraan">Kemitraan</option>
          <option value="lainnya">Lainnya</option>
        </Select>
      </Field>
      <Field label="Pesan" htmlFor="contact-message" error={errors.message?.message} hint="Ceritakan konteks dan kebutuhanmu." required>
        <Textarea id="contact-message" rows={6} placeholder="Halo Excode, saya ingin..." {...register("message")} aria-invalid={Boolean(errors.message)} />
      </Field>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[0.58rem] text-fg-subtle">Rata-rata respons &lt; 1 hari kerja.</p>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
          {isSubmitting ? "Mengirim..." : "Kirim pesan"}
        </Button>
      </div>
    </form>
  );
}
