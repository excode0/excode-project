"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

export function PasswordInput({
  id,
  placeholder,
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { id: string }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <input
        id={id}
        type={visible ? "text" : "password"}
        placeholder={placeholder}
        className={cn(
          "h-11 w-full rounded-lg border border-line bg-surface-2 px-3.5 pr-11 text-sm text-fg placeholder:text-fg-subtle transition-colors focus:border-gold-500/60 focus:outline-none aria-invalid:border-danger/60",
          className,
        )}
        {...props}
      />
      <button
        type="button"
        onClick={() => setVisible((value) => !value)}
        aria-label={visible ? "Sembunyikan password" : "Tampilkan password"}
        className="absolute right-1.5 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-md text-fg-subtle transition-colors hover:text-gold-300"
      >
        {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
      </button>
    </div>
  );
}

const levels = [
  { label: "Lemah", color: "bg-danger", width: "20%" },
  { label: "Cukup", color: "bg-warning", width: "45%" },
  { label: "Kuat", color: "bg-gold-400", width: "70%" },
  { label: "Sangat kuat", color: "bg-success", width: "100%" },
];

export function PasswordStrength({ password }: { password: string }) {
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password) || password.length >= 12) score += 1;
  const level = levels[Math.max(0, Math.min(score - 1, 3))];

  return (
    <div className="mt-1.5">
      <div className="flex gap-1">
        {Array.from({ length: 4 }).map((_, index) => (
          <span
            key={index}
            className={cn("h-1 flex-1 rounded-full transition-colors", index < score ? level.color : "bg-line")}
          />
        ))}
      </div>
      <p className="mt-1 text-[0.62rem] text-fg-subtle">
        Kekuatan password: <span className="text-fg-muted">{password ? level.label : "—"}</span>
      </p>
    </div>
  );
}
