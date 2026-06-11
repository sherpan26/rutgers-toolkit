import type { Metadata } from "next";
import { BrowseClient } from "@/components/BrowseClient";
import { CATEGORIES } from "@/lib/categories";
import type { CategoryName } from "@/lib/types";
import { getAllResources } from "@/data/resources";

export const metadata: Metadata = {
  title: "Browse resources",
  description:
    "Search and filter every Rutgers app, website, guide, bot, and official link by category, type, and source.",
};

const VALID_CATEGORIES = new Set<string>(CATEGORIES.map((c) => c.name));

/**
 * Server component. In Next 16 `searchParams` is async — we await it, sanitize
 * the incoming `?q=` and `?category=` values, then hand them to the client
 * filtering island as its initial state. Deep links like
 * /browse?category=Food work out of the box.
 */
export default async function BrowsePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const { q, category } = await searchParams;

  const initialQuery = typeof q === "string" ? q : "";
  const initialCategory: CategoryName | "all" =
    category && VALID_CATEGORIES.has(category)
      ? (category as CategoryName)
      : "all";

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="mb-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Browse resources
        </h1>
        <p className="mt-1 text-slate-500">
          Filter by category, type, and source to find exactly what you need.
        </p>
      </header>

      <BrowseClient
        resources={getAllResources()}
        initialQuery={initialQuery}
        initialCategory={initialCategory}
      />
    </div>
  );
}
