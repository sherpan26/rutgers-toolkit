"use client";

import Link from "next/link";
import { useState } from "react";
import { CATEGORIES, TYPES } from "@/lib/categories";
import type { Platform } from "@/lib/types";
import { cn } from "@/lib/utils";

const PLATFORMS: Platform[] = [
  "Web",
  "iOS",
  "Android",
  "Chrome",
  "Discord",
  "Cross-platform",
];

const EMPTY_FORM = {
  name: "",
  url: "",
  category: "",
  type: "",
  description: "",
  creator: "",
  whyUseful: "",
  email: "",
};

/**
 * Frontend-only submission form. There's no backend yet, so on submit we just
 * simulate a request and show a success state. The shape mirrors `Resource`,
 * so wiring it to Supabase later is a drop-in.
 */
export function SubmitForm() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [platforms, setPlatforms] = useState<Platform[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function togglePlatform(platform: Platform) {
    setPlatforms((prev) =>
      prev.includes(platform)
        ? prev.filter((p) => p !== platform)
        : [...prev, platform]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    // Simulate a network request. Replace with a real API/Supabase call later.
    await new Promise((resolve) => setTimeout(resolve, 700));
    setSubmittedName(form.name);
    setSubmitting(false);
  }

  function resetForm() {
    setForm(EMPTY_FORM);
    setPlatforms([]);
    setSubmittedName(null);
  }

  // ───────────────────────────── Success state ─────────────────────────────
  if (submittedName) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <div
          className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-3xl"
          aria-hidden
        >
          ✅
        </div>
        <h2 className="mt-4 text-2xl font-bold text-slate-900">
          Thanks for the submission!
        </h2>
        <p className="mx-auto mt-2 max-w-md text-slate-600">
          <span className="font-semibold">{submittedName}</span> has been sent to
          our review queue. Once it&apos;s checked, it&apos;ll show up in the toolkit.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={resetForm}
            className="rounded-xl bg-scarlet-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-scarlet-700"
          >
            Submit another
          </button>
          <Link
            href="/browse"
            className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            Browse resources
          </Link>
        </div>
      </div>
    );
  }

  // ───────────────────────────────── Form ──────────────────────────────────
  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Resource name" required className="sm:col-span-2">
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="e.g. Rutgers Bus Tracker"
            className={inputClass}
          />
        </Field>

        <Field label="URL" required className="sm:col-span-2">
          <input
            type="url"
            required
            value={form.url}
            onChange={(e) => update("url", e.target.value)}
            placeholder="https://"
            className={inputClass}
          />
        </Field>

        <Field label="Category" required>
          <select
            required
            value={form.category}
            onChange={(e) => update("category", e.target.value)}
            className={cn(inputClass, !form.category && "text-slate-400")}
          >
            <option value="" disabled>
              Select a category
            </option>
            {CATEGORIES.map((c) => (
              <option key={c.name} value={c.name} className="text-slate-900">
                {c.icon}  {c.name}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Type" required>
          <select
            required
            value={form.type}
            onChange={(e) => update("type", e.target.value)}
            className={cn(inputClass, !form.type && "text-slate-400")}
          >
            <option value="" disabled>
              Select a type
            </option>
            {TYPES.map((t) => (
              <option key={t.type} value={t.type} className="text-slate-900">
                {t.icon}  {t.label}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Platforms" className="sm:col-span-2">
          <div className="flex flex-wrap gap-2">
            {PLATFORMS.map((platform) => {
              const active = platforms.includes(platform);
              return (
                <button
                  key={platform}
                  type="button"
                  onClick={() => togglePlatform(platform)}
                  aria-pressed={active}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
                    active
                      ? "border-scarlet-300 bg-scarlet-50 text-scarlet-700"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  )}
                >
                  {platform}
                </button>
              );
            })}
          </div>
        </Field>

        <Field label="Description" required className="sm:col-span-2">
          <textarea
            required
            rows={3}
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            placeholder="What is it, in one or two sentences?"
            className={cn(inputClass, "resize-y")}
          />
        </Field>

        <Field label="Creator / maintainer">
          <input
            type="text"
            value={form.creator}
            onChange={(e) => update("creator", e.target.value)}
            placeholder="e.g. Rutgers OIT, a student club…"
            className={inputClass}
          />
        </Field>

        <Field label="Your email" hint="Optional — in case we have questions">
          <input
            type="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="netid@rutgers.edu"
            className={inputClass}
          />
        </Field>

        <Field label="Why is it useful?" required className="sm:col-span-2">
          <textarea
            required
            rows={3}
            value={form.whyUseful}
            onChange={(e) => update("whyUseful", e.target.value)}
            placeholder="What problem does it solve for students?"
            className={cn(inputClass, "resize-y")}
          />
        </Field>
      </div>

      <div className="flex flex-col-reverse items-center justify-between gap-3 border-t border-slate-100 pt-5 sm:flex-row">
        <p className="text-xs text-slate-400">
          Submissions are reviewed before going live. No account needed.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-xl bg-scarlet-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-scarlet-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {submitting ? "Submitting…" : "Submit resource"}
        </button>
      </div>
    </form>
  );
}

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-scarlet-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-scarlet-100";

/** Labeled field wrapper with optional required marker + hint. */
function Field({
  label,
  required,
  hint,
  className,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 flex items-center gap-1 text-sm font-medium text-slate-700">
        {label}
        {required && <span className="text-scarlet-600">*</span>}
        {hint && <span className="font-normal text-slate-400">· {hint}</span>}
      </span>
      {children}
    </label>
  );
}
