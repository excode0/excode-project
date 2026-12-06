"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function Switch({
  checked,
  onCheckedChange,
  label,
  description,
  disabled,
}: {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
}) {
  return (
    <label className={cn("flex cursor-pointer items-start justify-between gap-4", disabled && "cursor-not-allowed opacity-50")}>
      {label ? (
        <span className="flex flex-col gap-0.5">
          <span className="font-display text-sm text-fg">{label}</span>
          {description ? <span className="text-xs text-fg-muted">{description}</span> : null}
        </span>
      ) : null}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onCheckedChange(!checked)}
        className={cn(
          "relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors duration-300",
          checked ? "border-gold-500/60 bg-gold-500/25" : "border-line bg-elevated",
        )}
      >
        <span
          className={cn(
            "grid size-4 place-items-center rounded-full transition-all duration-300",
            checked ? "translate-x-6 bg-gold-400 text-ink-950" : "translate-x-1 bg-fg-subtle",
          )}
        >
          {checked ? <Check className="size-2.5" strokeWidth={3} /> : null}
        </span>
      </button>
    </label>
  );
}

export function Checkbox({
  checked,
  onChange,
  label,
  className,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("flex cursor-pointer items-center gap-2.5 text-sm text-fg-muted", className)}>
      <span
        onClick={(event) => {
          event.preventDefault();
          onChange(!checked);
        }}
        role="checkbox"
        aria-checked={checked}
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onChange(!checked);
          }
        }}
        className={cn(
          "grid size-4 shrink-0 place-items-center rounded border transition-colors",
          checked ? "border-gold-500 bg-gold-500 text-ink-950" : "border-line-strong bg-surface-2",
        )}
      >
        {checked ? <Check className="size-3" strokeWidth={3} /> : null}
      </span>
      {label}
    </label>
  );
}
