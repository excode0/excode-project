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
import { PasswordInput } from "@/components/auth/password-input";
import { SocialButtons } from "@/components/auth/social-buttons";
import { loginSchema, type LoginValues } from "@/types/schemas";

export function LoginForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", remember: true },
  });

  async function onSubmit() {
    await new Promise((resolve) => setTimeout(resolve, 750));
    toast.success("Berhasil masuk", { description: "Selamat datang kembali di Excode Project." });
    router.push("/dashboard");
  }

  return (
    <div>
      <p className="font-mono text-[0.6rem] uppercase tracking-[0.25em] text-gold-500">Masuk</p>
      <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-cream-50">Selamat datang kembali</h1>
      <p className="mt-1.5 text-sm text-fg-muted">Kelola library, order, dan project-mu di satu tempat.</p>

      <div className="mt-6">
        <SocialButtons />
      </div>

      <div className="my-6 flex items-center gap-3">
        <span className="h-px flex-1 bg-line" />
        <span className="font-mono text-[0.55rem] uppercase tracking-wider text-fg-subtle">atau dengan email</span>
        <span className="h-px flex-1 bg-line" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <Field label="Email" htmlFor="login-email" error={errors.email?.message} required>
          <Input id="login-email" type="email" placeholder="nama@email.com" autoComplete="email" {...register("email")} aria-invalid={Boolean(errors.email)} />
        </Field>
        <Field label="Password" htmlFor="login-password" error={errors.password?.message} required>
          <PasswordInput id="login-password" placeholder="Password kamu" autoComplete="current-password" {...register("password")} aria-invalid={Boolean(errors.password)} />
        </Field>
        <div className="flex items-center justify-between gap-3">
          <Checkbox checked={watch("remember") === true} onChange={(checked) => setValue("remember", checked)} label="Ingat saya" />
          <Link href="/forgot-password" className="text-xs text-gold-400 hover:text-gold-300">
            Lupa password?
          </Link>
        </div>
        <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? <Loader2 className="size-4 animate-spin" /> : <ArrowRight className="size-4" />}
          {isSubmitting ? "Memproses..." : "Masuk"}
        </Button>
      </form>

      <p className="mt-6 text-center text-xs text-fg-muted">
        Belum punya akun?{" "}
        <Link href="/register" className="font-medium text-gold-400 hover:text-gold-300">
          Daftar gratis
        </Link>
      </p>
      <p className="mt-6 rounded-lg border border-line bg-surface-2/50 px-3 py-2.5 text-center font-mono text-[0.58rem] leading-relaxed text-fg-subtle">
        Demo: gunakan email & password apa pun yang valid. Role dapat diganti di dashboard.
      </p>
    </div>
  );
}
