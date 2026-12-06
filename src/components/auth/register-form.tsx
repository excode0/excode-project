"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Field } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/switch";
import { PasswordInput, PasswordStrength } from "@/components/auth/password-input";
import { SocialButtons } from "@/components/auth/social-buttons";
import { registerSchema, type RegisterValues } from "@/types/schemas";

export function RegisterForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "", terms: true },
  });
  const password = watch("password");

  async function onSubmit() {
    await new Promise((resolve) => setTimeout(resolve, 900));
    toast.success("Akun berhasil dibuat", { description: "Selamat bergabung di Excode Project." });
    router.push("/dashboard");
  }

  return (
    <div>
      <p className="font-mono text-[0.6rem] uppercase tracking-[0.25em] text-gold-500">Daftar</p>
      <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-cream-50">Buat akun Excode</h1>
      <p className="mt-1.5 text-sm text-fg-muted">Gratis, tanpa kartu kredit. Akses produk dan pantau project.</p>

      <div className="mt-6">
        <SocialButtons />
      </div>

      <div className="my-6 flex items-center gap-3">
        <span className="h-px flex-1 bg-line" />
        <span className="font-mono text-[0.55rem] uppercase tracking-wider text-fg-subtle">atau dengan email</span>
        <span className="h-px flex-1 bg-line" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <Field label="Nama lengkap" htmlFor="register-name" error={errors.name?.message} required>
          <Input id="register-name" placeholder="Nama kamu" autoComplete="name" {...register("name")} aria-invalid={Boolean(errors.name)} />
        </Field>
        <Field label="Email" htmlFor="register-email" error={errors.email?.message} required>
          <Input id="register-email" type="email" placeholder="nama@email.com" autoComplete="email" {...register("email")} aria-invalid={Boolean(errors.email)} />
        </Field>
        <Field label="Password" htmlFor="register-password" error={errors.password?.message} required>
          <PasswordInput id="register-password" placeholder="Minimal 8 karakter" autoComplete="new-password" {...register("password")} aria-invalid={Boolean(errors.password)} />
          <PasswordStrength password={password} />
        </Field>
        <Field label="Konfirmasi password" htmlFor="register-confirm" error={errors.confirmPassword?.message} required>
          <PasswordInput id="register-confirm" placeholder="Ulangi password" autoComplete="new-password" {...register("confirmPassword")} aria-invalid={Boolean(errors.confirmPassword)} />
        </Field>
        <div>
          <Checkbox
            checked={watch("terms") === true}
            onChange={(checked) => setValue("terms", checked as true, { shouldValidate: true })}
            label={
              <span>
                Saya menyetujui{" "}
                <Link href="/legal/terms" className="text-gold-400 hover:text-gold-300">Syarat & Ketentuan</Link>{" "}
                dan{" "}
                <Link href="/legal/privacy" className="text-gold-400 hover:text-gold-300">Kebijakan Privasi</Link>.
              </span>
            }
          />
          {errors.terms ? <p className="mt-1 text-xs text-danger">{errors.terms.message}</p> : null}
        </div>
        <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? <Loader2 className="size-4 animate-spin" /> : <ArrowRight className="size-4" />}
          {isSubmitting ? "Membuat akun..." : "Daftar sekarang"}
        </Button>
      </form>

      <p className="mt-6 text-center text-xs text-fg-muted">
        Sudah punya akun?{" "}
        <Link href="/login" className="font-medium text-gold-400 hover:text-gold-300">
          Masuk
        </Link>
      </p>
    </div>
  );
}
