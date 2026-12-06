import { Loader2 } from "lucide-react";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "gold" | "outline" | "ghost" | "danger" | "cream";
export type ButtonSize = "sm" | "md" | "lg" | "icon";

const variants: Record<ButtonVariant, string> = {
  gold: "gold-gradient text-ink-950 font-semibold hover:brightness-110 border border-gold-300/40 shadow-[0_12px_40px_-18px_rgba(212,168,74,0.6)]",
  outline: "border border-line-strong bg-transparent text-fg hover:border-gold-500/60 hover:text-gold-300",
  ghost: "bg-transparent text-fg-muted hover:bg-elevated hover:text-fg",
  danger: "bg-danger/12 text-danger border border-danger/30 hover:bg-danger/20",
  cream: "bg-cream-50 text-ink-950 font-semibold hover:bg-cream-100",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-xs gap-1.5",
  md: "h-11 px-5 text-sm gap-2",
  lg: "h-13 px-7 text-sm gap-2.5",
  icon: "size-10 p-0",
};

export function buttonVariants({
  variant = "gold",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(
    "inline-flex shrink-0 items-center justify-center rounded-lg font-display tracking-wide transition-all duration-300 ease-brand disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );
}

export function Button({
  className,
  variant = "gold",
  size = "md",
  loading,
  children,
  disabled,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), variant === "gold" && "gold-sweep", className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
      {children}
    </button>
  );
}
