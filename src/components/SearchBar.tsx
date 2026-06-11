"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";

/**
 * Big hero search box. It's a controlled form that routes to /browse?q=…
 * on submit, where the Browse page picks the query up as its initial state.
 */
export function SearchBar({
  placeholder = "Search apps, guides, official links…",
  autoFocus = false,
}: {
  placeholder?: string;
  autoFocus?: boolean;
}) {
  const router = useRouter();
  const [value, setValue] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = value.trim();
    router.push(q ? `/browse?q=${encodeURIComponent(q)}` : "/browse");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full items-center gap-2.5 rounded-2xl border border-slate-200 bg-white p-1.5 pl-4 shadow-lg shadow-slate-900/5 transition-all focus-within:border-scarlet-300 focus-within:shadow-xl focus-within:shadow-scarlet-600/5 focus-within:ring-4 focus-within:ring-scarlet-600/10"
    >
      <Search className="h-5 w-5 shrink-0 text-slate-400" aria-hidden />
      <input
        type="search"
        value={value}
        autoFocus={autoFocus}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        aria-label="Search resources"
        className="min-w-0 flex-1 bg-transparent py-2.5 text-[15px] text-slate-900 placeholder:text-slate-400 focus:outline-none"
      />
      <button
        type="submit"
        className="shrink-0 rounded-xl bg-scarlet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-scarlet-700"
      >
        Search
      </button>
    </form>
  );
}
