"use client";

import { useState } from "react";
import { CheckCircle2, Flag } from "lucide-react";

/**
 * Frontend-only "report broken link" control. With no backend yet it just
 * acknowledges the click in-place — wired to an API route or Supabase later.
 */
export function ReportBrokenLink({ resourceName }: { resourceName: string }) {
  const [reported, setReported] = useState(false);

  if (reported) {
    return (
      <p className="flex items-center gap-1.5 text-sm font-medium text-emerald-600">
        <CheckCircle2 className="h-4 w-4" aria-hidden />
        Thanks — we&apos;ll re-check this link.
      </p>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setReported(true)}
      aria-label={`Report ${resourceName} as a broken link`}
      className="flex items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-scarlet-600"
    >
      <Flag className="h-4 w-4" aria-hidden />
      Report broken link
    </button>
  );
}
