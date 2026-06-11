"use client";

import { useMemo, useState } from "react";
import { ResourceCard } from "@/components/ResourceCard";
import { EmptyState } from "@/components/EmptyState";
import { CATEGORIES, TYPES } from "@/lib/categories";
import type {
  CategoryName,
  Resource,
  ResourceType,
  StatusFilter,
} from "@/lib/types";
import { filterResources } from "@/data/resources";
import { cn } from "@/lib/utils";

const STATUS_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "official", label: "Official" },
  { value: "community", label: "Community" },
  { value: "verified", label: "Verified" },
];

/**
 * Client-side filtering UI for the Browse page. Receives the full dataset plus
 * any initial filters parsed from the URL, then filters in-memory as the user
 * types/toggles — instant, no round-trips.
 */
export function BrowseClient({
  resources,
  initialQuery = "",
  initialCategory = "all",
}: {
  resources: Resource[];
  initialQuery?: string;
  initialCategory?: CategoryName | "all";
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<CategoryName | "all">(initialCategory);
  const [type, setType] = useState<ResourceType | "all">("all");
  const [status, setStatus] = useState<StatusFilter>("all");

  const results = useMemo(
    () => filterResources(resources, { query, category, type, status }),
    [resources, query, category, type, status]
  );

  const isFiltering =
    query.trim() !== "" || category !== "all" || type !== "all" || status !== "all";

  function resetFilters() {
    setQuery("");
    setCategory("all");
    setType("all");
    setStatus("all");
  }

  return (
    <div>
      {/* Filter controls */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        {/* Search */}
        <div className="relative">
          <svg
            viewBox="0 0 20 20"
            fill="none"
            className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
            aria-hidden
          >
            <path
              d="m18 18-3.5-3.5M16 9a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, tag, or keyword…"
            aria-label="Search resources"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-scarlet-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-scarlet-100"
          />
        </div>

        {/* Dropdowns + status segmented control */}
        <div className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row">
            <Select
              label="Category"
              value={category}
              onChange={(v) => setCategory(v as CategoryName | "all")}
              options={[
                { value: "all", label: "All categories" },
                ...CATEGORIES.map((c) => ({
                  value: c.name,
                  label: `${c.icon}  ${c.name}`,
                })),
              ]}
            />
            <Select
              label="Type"
              value={type}
              onChange={(v) => setType(v as ResourceType | "all")}
              options={[
                { value: "all", label: "All types" },
                ...TYPES.map((t) => ({
                  value: t.type,
                  label: `${t.icon}  ${t.label}`,
                })),
              ]}
            />
          </div>

          <div className="inline-flex w-full rounded-xl border border-slate-200 bg-slate-50 p-1 sm:w-auto">
            {STATUS_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setStatus(opt.value)}
                className={cn(
                  "flex-1 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors sm:flex-none",
                  status === opt.value
                    ? "bg-white text-scarlet-700 shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Result count + clear */}
      <div className="mt-5 flex items-center justify-between">
        <p className="text-sm text-slate-500">
          <span className="font-semibold text-slate-900">{results.length}</span>{" "}
          {results.length === 1 ? "resource" : "resources"}
          {isFiltering ? " found" : ""}
        </p>
        {isFiltering && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-sm font-medium text-scarlet-600 hover:text-scarlet-700"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Results */}
      {results.length > 0 ? (
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      ) : (
        <div className="mt-4">
          <EmptyState onReset={resetFilters} />
        </div>
      )}
    </div>
  );
}

/** Styled native select with a floating label. */
function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="relative block">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-3 pr-9 text-sm font-medium text-slate-700 focus:border-scarlet-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-scarlet-100 sm:w-48"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <svg
        viewBox="0 0 20 20"
        fill="none"
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
        aria-hidden
      >
        <path
          d="m6 8 4 4 4-4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </label>
  );
}
