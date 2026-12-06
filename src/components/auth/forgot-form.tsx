"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Field } from "@/components/ui/input";
import { forgotPasswordSchema, type ForgotPasswordValues } from "@/types/schemas";

export function ForgotForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  async function onSubmit() {
    await new Promise((resolve) => setTimeout(resolve, 750));
    setSent(true);
  }

  if (sent) {
    return (
      <div className="text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-full border border-success/30 bg-success/10 text-success">
          <CheckCircle2 className="size-6" />
        </span>
        <h1 className="mt-5 font-display text-2xl font-bold text-cream-50">Cek email kamu</h1>
        <p className="mt-2 text-sm leading-relaxed text-fg-muted">
          Jika <span className="text-fg">{getValues("email")}</span> terdaftar, kami mengirim tautan reset
          password. Tautan berlaku 30 menit.
        </p>
        <Link href="/login" className="mt-6 inline-flex items-center gap-1.5 text-xs text-gold-400 hover:text-gold-300">
          <ArrowLeft className="size-3.5" /> Kembali ke login
        </Link>
      </div>
    );
  }

  return (
    <div>
      <p className="font-mono text-[0.6rem] uppercase tracking-[0.25em] text-gold-500">Reset akses</p>
      <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-cream-50">Lupa password?</h1>
      <p className="mt-1.5 text-sm text-fg-muted">
        Masukkan email akunmu. Kami akan mengirim tautan untuk membuat password baru.
      </p>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
        <Field label="Email" htmlFor="forgot-email" error={errors.email?.message} required>
          <Input id="forgot-email" type="email" placeholder="nama@email.com" autoComplete="email" {...register("email")} aria-invalid={Boolean(errors.email)} />
        </Field>
        <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
          {isSubmitting ? "Mengirim..." : "Kirim tautan reset"}
        </Button>
      </form>
      <Link href="/login" className="mt-6 inline-flex items-center gap-1.5 text-xs text-fg-muted hover:text-gold-300">
        <ArrowLeft className="size-3.5" /> Kembali ke login
      </Link>
    </div>
  );
}
