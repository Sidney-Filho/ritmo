"use client";

import { useFormStatus } from "react-dom";
import type { InputHTMLAttributes, ReactNode } from "react";

export const inputClass =
  "mt-2 h-11 w-full rounded-lg border border-control bg-surface px-3 text-base transition-colors duration-150 hover:border-muted focus-visible:border-ring aria-[invalid=true]:border-danger-ink";

export function Field({
  label,
  hint,
  error,
  id,
  ...props
}: {
  label: string;
  hint?: string;
  error?: string;
  id: string;
} & InputHTMLAttributes<HTMLInputElement>) {
  const describedBy =
    [hint ? `${id}-hint` : null, error ? `${id}-error` : null]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={inputClass}
        {...props}
      />
      {hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-danger-ink">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function SubmitButton({
  children,
  pendingLabel,
  variant = "primary",
  className = "",
}: {
  children: ReactNode;
  pendingLabel: string;
  variant?: "primary" | "secondary";
  className?: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={`h-11 cursor-pointer rounded-lg px-5 font-semibold transition-colors duration-150 disabled:cursor-wait disabled:opacity-70 ${
        variant === "primary"
          ? "bg-accent text-accent-ink hover:bg-accent-hover"
          : "border border-control bg-surface hover:bg-surface-2"
      } ${className}`}
    >
      {pending ? pendingLabel : children}
    </button>
  );
}

export function FormMessage({
  tone,
  children,
}: {
  tone: "error" | "success";
  children: ReactNode;
}) {
  return (
    <p
      role={tone === "error" ? "alert" : "status"}
      className={`text-sm font-medium ${
        tone === "error" ? "text-danger-ink" : "text-success-ink"
      }`}
    >
      {children}
    </p>
  );
}
