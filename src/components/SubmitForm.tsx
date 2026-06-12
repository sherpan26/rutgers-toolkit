"use client";

import Link from "next/link";
import { useState } from "react";
import { BadgePercent, CheckCircle2, ChevronDown } from "lucide-react";
import {
  CATEGORIES,
  PERK_ELIGIBILITIES,
  PERK_TYPES,
  PLATFORMS,
  REDEMPTION_METHODS,
  SOURCES,
  TYPES,
} from "@/lib/categories";
import type { Platform } from "@/lib/types";
import { cn } from "@/lib/utils";

const EMPTY_FORM = {
  name: "",
  url: "",
  category: "",
  sourceType: "",
  resourceType: "",
  description: "",
  creatorName: "",
  whyUseful: "",
  trustNote: "",
  email: "",
  perkType: "",
  eligibility: "",
  redemptionMethod: "",
  expiresAt: "",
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

  /** Changing category clears perk fields when leaving Student Perks. */
  function updateCategory(value: string) {
    setForm((prev) =>
      value === "Student Perks"
        ? { ...prev, category: value }
        : {
            ...prev,
            category: value,
            perkType: "",
            eligibility: "",
            redemptionMethod: "",
            expiresAt: "",
          }
    );
  }

  const isPerkCategory = form.category === "Student Perks";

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
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-8 text-center sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-7 w-7" strokeWidth={1.75} aria-hidden />
        </div>
        <h2 className="mt-5 text-2xl font-bold tracking-tight text-slate-900">
          Thanks for the submission!
        </h2>
        <p className="mx-auto mt-2 max-w-md leading-relaxed text-slate-600">
          <span className="font-semibold">{submittedName}</span> has been sent to
          our review queue. Once it&apos;s checked and classified, it&apos;ll
          show up in the toolkit.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={resetForm}
            className="rounded-xl bg-scarlet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-scarlet-700"
          >
            Submit another
          </button>
          <Link
            href="/browse"
            className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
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
      className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
    >
      <div className="space-y-10 p-6 sm:p-8">
        {/* Section 1 — the resource itself */}
        <FormSection
          step="01"
          title="The resource"
          caption="What is it, where does it live, and who maintains it?"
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

            <Field
              label="URL"
              required
              hint="Direct link to the tool"
              className="sm:col-span-2"
            >
              <input
                type="url"
                required
                value={form.url}
                onChange={(e) => update("url", e.target.value)}
                placeholder="https://"
                className={inputClass}
              />
            </Field>

            <Field label="Category" required hint="The problem it solves">
              <SelectWrap>
                <select
                  required
                  value={form.category}
                  onChange={(e) => updateCategory(e.target.value)}
                  className={cn(
                    inputClass,
                    "appearance-none pr-9",
                    !form.category && "text-slate-400"
                  )}
                >
                  <option value="" disabled>
                    Select a category
                  </option>
                  {CATEGORIES.map((c) => (
                    <option key={c.name} value={c.name} className="text-slate-900">
                      {c.name}
                    </option>
                  ))}
                </select>
              </SelectWrap>
            </Field>

            <Field label="Resource type" required>
              <SelectWrap>
                <select
                  required
                  value={form.resourceType}
                  onChange={(e) => update("resourceType", e.target.value)}
                  className={cn(
                    inputClass,
                    "appearance-none pr-9",
                    !form.resourceType && "text-slate-400"
                  )}
                >
                  <option value="" disabled>
                    Select a type
                  </option>
                  {TYPES.map((t) => (
                    <option key={t.type} value={t.type} className="text-slate-900">
                      {t.label}
                    </option>
                  ))}
                </select>
              </SelectWrap>
            </Field>

            <Field label="Source type" required className="sm:col-span-2">
              <SelectWrap>
                <select
                  required
                  value={form.sourceType}
                  onChange={(e) => update("sourceType", e.target.value)}
                  className={cn(
                    inputClass,
                    "appearance-none pr-9",
                    !form.sourceType && "text-slate-400"
                  )}
                >
                  <option value="" disabled>
                    Who maintains it?
                  </option>
                  {SOURCES.map((s) => (
                    <option key={s.type} value={s.type} className="text-slate-900">
                      {s.type} — {s.description}
                    </option>
                  ))}
                </select>
              </SelectWrap>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Source type helps students understand who maintains the
                resource.
              </p>
            </Field>

            <Field
              label="Platforms"
              hint="Select all that apply"
              className="sm:col-span-2"
            >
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
                        "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                        active
                          ? "border-scarlet-300 bg-scarlet-50 text-scarlet-700"
                          : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                      )}
                    >
                      {platform}
                    </button>
                  );
                })}
              </div>
            </Field>

            {/* Perk details — appear only for the Student Perks category */}
            {isPerkCategory && (
              <div className="grid grid-cols-1 gap-5 rounded-2xl border border-cyan-100 bg-cyan-50/40 p-4 sm:col-span-2 sm:grid-cols-2">
                <p className="flex items-center gap-1.5 text-xs font-medium text-cyan-800 sm:col-span-2">
                  <BadgePercent className="h-3.5 w-3.5" aria-hidden />
                  Perk details — all optional, but they help students claim it
                  faster.
                </p>
                <Field label="Perk type">
                  <SelectWrap>
                    <select
                      value={form.perkType}
                      onChange={(e) => update("perkType", e.target.value)}
                      className={cn(
                        inputClass,
                        "appearance-none pr-9",
                        !form.perkType && "text-slate-400"
                      )}
                    >
                      <option value="">Select a perk type</option>
                      {PERK_TYPES.map((p) => (
                        <option key={p} value={p} className="text-slate-900">
                          {p}
                        </option>
                      ))}
                    </select>
                  </SelectWrap>
                </Field>
                <Field label="Eligibility">
                  <SelectWrap>
                    <select
                      value={form.eligibility}
                      onChange={(e) => update("eligibility", e.target.value)}
                      className={cn(
                        inputClass,
                        "appearance-none pr-9",
                        !form.eligibility && "text-slate-400"
                      )}
                    >
                      <option value="">Who can claim it?</option>
                      {PERK_ELIGIBILITIES.map((p) => (
                        <option key={p} value={p} className="text-slate-900">
                          {p}
                        </option>
                      ))}
                    </select>
                  </SelectWrap>
                </Field>
                <Field label="Redemption method">
                  <SelectWrap>
                    <select
                      value={form.redemptionMethod}
                      onChange={(e) =>
                        update("redemptionMethod", e.target.value)
                      }
                      className={cn(
                        inputClass,
                        "appearance-none pr-9",
                        !form.redemptionMethod && "text-slate-400"
                      )}
                    >
                      <option value="">How is it claimed?</option>
                      {REDEMPTION_METHODS.map((p) => (
                        <option key={p} value={p} className="text-slate-900">
                          {p}
                        </option>
                      ))}
                    </select>
                  </SelectWrap>
                </Field>
                <Field label="Expires" hint="If it's a limited-time deal">
                  <input
                    type="date"
                    value={form.expiresAt}
                    onChange={(e) => update("expiresAt", e.target.value)}
                    className={inputClass}
                  />
                </Field>
              </div>
            )}
          </div>
        </FormSection>

        {/* Section 2 — the pitch */}
        <FormSection
          step="02"
          title="Make the case"
          caption="Help us (and other students) understand why it belongs here."
        >
          <div className="grid grid-cols-1 gap-5">
            <Field label="Description" required>
              <textarea
                required
                rows={3}
                value={form.description}
                onChange={(e) => update("description", e.target.value)}
                placeholder="What is it, in one or two sentences?"
                className={cn(inputClass, "resize-y")}
              />
            </Field>

            <Field label="Why is it useful?" required>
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
        </FormSection>

        {/* Section 3 — attribution & contact */}
        <FormSection
          step="03"
          title="Attribution & contact"
          caption="All optional — but they help us verify and classify faster."
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field label="Creator or organization">
              <input
                type="text"
                value={form.creatorName}
                onChange={(e) => update("creatorName", e.target.value)}
                placeholder="e.g. Rutgers OIT, a student club…"
                className={inputClass}
              />
            </Field>

            <Field label="Your email" hint="In case we have questions">
              <input
                type="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder="netid@rutgers.edu"
                className={inputClass}
              />
            </Field>

            <Field
              label="Affiliation or trust note"
              hint="How does it relate to Rutgers?"
              className="sm:col-span-2"
            >
              <textarea
                rows={2}
                value={form.trustNote}
                onChange={(e) => update("trustNote", e.target.value)}
                placeholder="e.g. Licensed by Rutgers OIT; built by RU students; independent of the university…"
                className={cn(inputClass, "resize-y")}
              />
            </Field>
          </div>
        </FormSection>
      </div>

      {/* Action bar */}
      <div className="flex flex-col-reverse items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/70 px-6 py-4 sm:flex-row sm:px-8">
        <p className="text-xs text-slate-400">
          Submissions are reviewed by hand before going live. No account needed.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-xl bg-scarlet-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-scarlet-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {submitting ? "Submitting…" : "Submit resource"}
        </button>
      </div>
    </form>
  );
}

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-scarlet-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-scarlet-600/10";

/** Numbered form section with title + caption. */
function FormSection({
  step,
  title,
  caption,
  children,
}: {
  step: string;
  title: string;
  caption: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset>
      <legend className="flex items-baseline gap-2.5">
        <span className="font-mono text-xs font-semibold text-scarlet-600">
          {step}
        </span>
        <span className="text-base font-bold tracking-tight text-slate-900">
          {title}
        </span>
      </legend>
      <p className="mt-1 pl-[1.875rem] text-xs text-slate-400">{caption}</p>
      <div className="mt-5">{children}</div>
    </fieldset>
  );
}

/** Wraps a native select with a chevron affordance. */
function SelectWrap({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative block">
      {children}
      <ChevronDown
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
        aria-hidden
      />
    </span>
  );
}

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
      <span className="mb-1.5 flex items-baseline gap-1.5 text-sm font-medium text-slate-700">
        {label}
        {required && (
          <span className="text-scarlet-600" aria-hidden>
            *
          </span>
        )}
        {hint && (
          <span className="text-xs font-normal text-slate-400">· {hint}</span>
        )}
      </span>
      {children}
    </label>
  );
}
