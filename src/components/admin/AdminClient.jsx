"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useFormStatus } from "react-dom";
import { Check, Copy, Loader2, Lock, Trash2 } from "lucide-react";
import { INQUIRY_STATUSES } from "@/data/inquiryStatus";

const INPUT =
  "mt-2 w-full rounded-2xl border border-[#111]/10 bg-white px-4 py-3.5 text-[15px] outline-none focus:border-[#111] focus:ring-4 focus:ring-[#8FE63B]/40 transition";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setPending(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email: fd.get("email"), password: fd.get("password") }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        router.replace("/admin");
        router.refresh();
        return;
      }
      setError(data.error || "Couldn't sign in. Try again.");
    } catch {
      setError("Network error. Check your connection and try again.");
    }
    setPending(false);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block">
        <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#555754]">Email</span>
        <input type="email" name="email" required autoFocus autoComplete="username" className={INPUT} />
      </label>
      <label className="block">
        <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#555754]">Password</span>
        <input type="password" name="password" required autoComplete="current-password" className={INPUT} />
      </label>
      {error && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#111111] py-3.5 text-sm font-bold text-white hover:bg-[#20A85A] disabled:opacity-60 transition-colors"
      >
        {pending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}

/** Status dropdown that saves as soon as it changes. */
export function StatusSelect({ id, status, action }) {
  return (
    <form action={action}>
      <input type="hidden" name="id" value={id} />
      <select
        name="status"
        defaultValue={status}
        onChange={(e) => e.currentTarget.form.requestSubmit()}
        aria-label="Inquiry status"
        className="w-full rounded-2xl border border-[#111]/10 bg-white px-4 py-3 text-sm font-bold outline-none focus:border-[#111] focus:ring-4 focus:ring-[#8FE63B]/40 cursor-pointer"
      >
        {INQUIRY_STATUSES.map((s) => (
          <option key={s.id} value={s.id}>
            {s.label}
          </option>
        ))}
      </select>
      <SavingHint />
    </form>
  );
}

function SavingHint() {
  const { pending } = useFormStatus();
  return (
    <p className="mt-2 h-4 text-xs text-[#555754]" aria-live="polite">
      {pending ? "Saving…" : ""}
    </p>
  );
}

export function SubmitButton({ children, className, pendingText = "Saving…" }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={className}>
      {pending ? pendingText : children}
    </button>
  );
}

export function DeleteButton({ id, action }) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!window.confirm("Delete this inquiry for good? This can't be undone.")) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-full border border-red-200 px-4 py-2 text-xs font-bold text-red-700 hover:bg-red-50 transition-colors"
      >
        <Trash2 className="w-3.5 h-3.5" /> Delete inquiry
      </button>
    </form>
  );
}

export function CopyButton({ value, label = "Copy" }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setDone(true);
          setTimeout(() => setDone(false), 1500);
        } catch {
          // Clipboard blocked (http or permissions): nothing to do.
        }
      }}
      className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold opacity-60 hover:opacity-100 transition-opacity"
      aria-label={`${label} ${value}`}
    >
      {done ? <Check className="w-3.5 h-3.5 text-[#20A85A]" /> : <Copy className="w-3.5 h-3.5" />}
      {done ? "Copied" : label}
    </button>
  );
}
