import type { Metadata } from "next";
import { SubmitForm } from "@/components/SubmitForm";

export const metadata: Metadata = {
  title: "Submit a resource",
  description:
    "Suggest a Rutgers app, website, guide, bot, or official link for the toolkit.",
};

export default function SubmitPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <header className="mb-6 text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Submit a resource
        </h1>
        <p className="mx-auto mt-2 max-w-lg text-slate-500">
          Found something that makes Rutgers life easier? Share it with the
          community. We review every submission before it goes live.
        </p>
      </header>

      <SubmitForm />
    </div>
  );
}
