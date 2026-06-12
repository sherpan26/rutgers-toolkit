"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { ResourceCard } from "@/components/ResourceCard";
import { EmptyState } from "@/components/EmptyState";
import {
  CATEGORIES,
  PLATFORMS,
  SOURCES,
  TYPES,
  VERIFICATIONS,
} from "@/lib/categories";
import type {
  CategoryName,
  Platform,
  Resource,
  ResourceType,
  SourceType,
  VerificationStatus,
} from "@/lib/types";
import { filterResources } from "@/data/resources";

export interface BrowseInitialFilters {
  query?: string;
  category?: CategoryName | "all";
  source?: SourceType | "all";
  type?: ResourceType | "all";
  platform?: Platform | "all";
  verification?: VerificationStatus | "all";
}

/**
 * Client-side filtering UI for the Browse page. Receives the full dataset plus
 * any initial filters parsed from the URL, then filters in-memory as the user
 * types/toggles — instant, no round-trips.
 *
 * Active filters are mirrored back into the query string (replaceState, no
 * navigation) so any filter state is shareable as a link:
 *   /browse?category=Transportation&source=Rutgers-affiliated&type=app&status=verified
 */
export function BrowseClient({
  resources,
  initial,
}: {
  resources: Resource[];
  initial: BrowseInitialFilters;
}) {
  const [query, setQuery] = useState(initial.query ?? "");
  const [category, setCategory] = useState<CategoryName | "all">(
    initial.category ?? "all"
  );
  const [source, setSource] = useState<SourceType | "all">(
    initial.source ?? "all"
  );
  const [type, setType] = useState<ResourceType | "all">(initial.type ?? "all");
  const [platform, setPlatform] = useState<Platform | "all">(
    initial.platform ?? "all"
  );
  const [verification, setVerification] = useState<VerificationStatus | "all">(
    initial.verification ?? "all"
  );

  const results = useMemo(
    () =>
      filterResources(resources, {
        query,
        category,
        source,
        type,
        platform,
        verification,
      }),
    [resources, query, category, source, type, platform, verification]
  );

  const isFiltering =
    query.trim() !== "" ||
    category !== "all" ||
    source !== "all" ||
    type !== "all" ||
    platform !== "all" ||
    verification !== "all";

  // Keep the URL shareable: reflect filters into the query string without
  // triggering a navigation or server round-trip.
  useEffect(() => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (category !== "all") params.set("category", category);
    if (source !== "all") params.set("source", source);
    if (type !== "all") params.set("type", type);
    if (platform !== "all") params.set("platform", platform);
    if (verification !== "all") params.set("status", verification);
    const qs = params.toString();
    window.history.replaceState(
      null,
      "",
      qs ? `?${qs}` : window.location.pathname
    );
  }, [query, category, source, type, platform, verification]);

  function resetFilters() {
    setQuery("");
    setCategory("all");
    setSource("all");
    setType("all");
    setPlatform("all");
    setVerification("all");
  }

  return (
    <div>
      {/* Filter panel — sticks below the navbar on desktop */}
      <div className="z-30 lg:sticky lg:top-[4.5rem]">
        <div className="rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-sm backdrop-blur-md">
          {/* Search */}
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-slate-400"
              aria-hidden
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, tag, or keyword…"
              aria-label="Search resources"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-scarlet-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-scarlet-600/10"
            />
          </div>

          {/* Facet selects */}
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
            <FacetSelect
              label="Category"
              value={category}
              onChange={(v) => setCategory(v as CategoryName | "all")}
              options={[
                { value: "all", label: "All categories" },
                ...CATEGORIES.map((c) => ({ value: c.name, label: c.name })),
              ]}
            />
            <FacetSelect
              label="Source"
              value={source}
              onChange={(v) => setSource(v as SourceType | "all")}
              options={[
                { value: "all", label: "All sources" },
                ...SOURCES.map((s) => ({ value: s.type, label: s.type })),
              ]}
            />
            <FacetSelect
              label="Type"
              value={type}
              onChange={(v) => setType(v as ResourceType | "all")}
              options={[
                { value: "all", label: "All types" },
                ...TYPES.map((t) => ({ value: t.type, label: t.label })),
              ]}
            />
            <FacetSelect
              label="Platform"
              value={platform}
              onChange={(v) => setPlatform(v as Platform | "all")}
              options={[
                { value: "all", label: "All platforms" },
                ...PLATFORMS.map((p) => ({ value: p, label: p })),
              ]}
            />
            <FacetSelect
              label="Verification"
              value={verification}
              onChange={(v) => setVerification(v as VerificationStatus | "all")}
              options={[
                { value: "all", label: "All statuses" },
                ...VERIFICATIONS.map((v) => ({
                  value: v.status,
                  label: v.label,
                })),
              ]}
            />
          </div>
        </div>
      </div>

      {/* Result meta: count + active filter chips */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <p className="mr-1 text-sm text-slate-500">
          <span className="font-semibold text-slate-900">{results.length}</span>{" "}
          {results.length === 1 ? "resource" : "resources"}
          {isFiltering ? " found" : ""}
        </p>

        {query.trim() && (
          <FilterChip label={`“${query.trim()}”`} onRemove={() => setQuery("")} />
        )}
        {category !== "all" && (
          <FilterChip label={category} onRemove={() => setCategory("all")} />
        )}
        {source !== "all" && (
          <FilterChip label={source} onRemove={() => setSource("all")} />
        )}
        {type !== "all" && (
          <FilterChip
            label={TYPES.find((t) => t.type === type)?.label ?? type}
            onRemove={() => setType("all")}
          />
        )}
        {platform !== "all" && (
          <FilterChip label={platform} onRemove={() => setPlatform("all")} />
        )}
        {verification !== "all" && (
          <FilterChip
            label={
              VERIFICATIONS.find((v) => v.status === verification)?.label ??
              verification
            }
            onRemove={() => setVerification("all")}
          />
        )}

        {isFiltering && (
          <button
            type="button"
            onClick={resetFilters}
            className="ml-auto text-sm font-medium text-scarlet-600 transition-colors hover:text-scarlet-700"
          >
            Clear all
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

/** Removable chip showing one active filter. */
function FilterChip({
  label,
  onRemove,
}: {
  label: string;
  onRemove: () => void;
}) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-scarlet-200/70 bg-scarlet-50 py-0.5 pl-2.5 pr-1 text-xs font-medium text-scarlet-700">
      {label}
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${label} filter`}
        className="rounded-full p-0.5 transition-colors hover:bg-scarlet-100"
      >
        <X className="h-3 w-3" aria-hidden />
      </button>
    </span>
  );
}

/** Labeled native select with a chevron affordance. */
function FacetSelect({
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
    <label className="block min-w-0">
      <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </span>
      <span className="relative block">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-2 pl-3 pr-8 text-sm font-medium text-slate-700 transition-colors focus:border-scarlet-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-scarlet-600/10"
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          aria-hidden
        />
      </span>
    </label>
  );
}
