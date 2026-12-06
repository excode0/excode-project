"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/input";
import { PasswordInput, PasswordStrength } from "@/components/auth/password-input";
import { z } from "zod";

const resetSchema = z
  .object({
    password: z
      .string()
      .min(8, "Minimal 8 karakter")
      .regex(/[A-Z]/, "Tambahkan minimal satu huruf besar")
      .regex(/[0-9]/, "Tambahkan minimal satu angka"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Konfirmasi password tidak cocok",
  });
type ResetValues = z.infer<typeof resetSchema>;

export function ResetForm() {
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ResetValues>({
    resolver: zodResolver(resetSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });
  const password = watch("password");

  async function onSubmit() {
    await new Promise((resolve) => setTimeout(resolve, 800));
    setDone(true);
  }

  if (done) {
    return (
      <div className="text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-full border border-success/30 bg-success/10 text-success">
          <CheckCircle2 className="size-6" />
        </span>
        <h1 className="mt-5 font-display text-2xl font-bold text-cream-50">Password diperbarui</h1>
        <p className="mt-2 text-sm text-fg-muted">Gunakan password barumu untuk masuk kembali ke akun.</p>
        <Link href="/login" className="mt-6 inline-flex text-sm font-medium text-gold-400 hover:text-gold-300">
          Masuk ke akun →
        </Link>
      </div>
    );
  }

  return (
    <div>
      <p className="font-mono text-[0.6rem] uppercase tracking-[0.25em] text-gold-500">Password baru</p>
      <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-cream-50">Buat password baru</h1>
      <p className="mt-1.5 text-sm text-fg-muted">Gunakan minimal 8 karakter dengan huruf besar dan angka.</p>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
        <Field label="Password baru" htmlFor="reset-password" error={errors.password?.message} required>
          <PasswordInput id="reset-password" placeholder="Password baru" autoComplete="new-password" {...register("password")} aria-invalid={Boolean(errors.password)} />
          <PasswordStrength password={password} />
        </Field>
        <Field label="Konfirmasi password" htmlFor="reset-confirm" error={errors.confirmPassword?.message} required>
          <PasswordInput id="reset-confirm" placeholder="Ulangi password baru" autoComplete="new-password" {...register("confirmPassword")} aria-invalid={Boolean(errors.confirmPassword)} />
        </Field>
        <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? <Loader2 className="size-4 animate-spin" /> : null}
          {isSubmitting ? "Menyimpan..." : "Simpan password"}
        </Button>
      </form>
    </div>
  );
}
