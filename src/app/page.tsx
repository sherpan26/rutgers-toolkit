import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  Briefcase,
  Building2,
  Bus,
  ClipboardList,
  GraduationCap,
  Home as HomeIcon,
  Landmark,
  LayoutGrid,
  Sparkles,
  Users,
  UtensilsCrossed,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { SearchBar } from "@/components/SearchBar";
import { ResourceCard } from "@/components/ResourceCard";
import { CATEGORIES } from "@/lib/categories";
import { cn } from "@/lib/utils";
import {
  getAllResources,
  getCategoryCounts,
  getFeaturedResources,
  getPerkResources,
  getRecentlyAdded,
} from "@/data/resources";

/** Problem-based quick links — students think in tasks, not taxonomies. */
const TASKS: { icon: LucideIcon; label: string; href: string }[] = [
  { icon: Bus, label: "Track Rutgers buses", href: "/browse?q=bus" },
  {
    icon: ClipboardList,
    label: "Plan next semester's classes",
    href: `/browse?category=${encodeURIComponent("Registration & Courses")}`,
  },
  {
    icon: UtensilsCrossed,
    label: "Check dining options",
    href: `/browse?category=${encodeURIComponent("Food & Dining")}`,
  },
  { icon: HomeIcon, label: "Find housing resources", href: "/browse?category=Housing" },
  { icon: Briefcase, label: "Prep for the career fair", href: "/browse?category=Career" },
  {
    icon: Wifi,
    label: "Fix NetID or WiFi",
    href: `/browse?category=${encodeURIComponent("Tech & NetID")}`,
  },
];

export default function HomePage() {
  const all = getAllResources();
  const total = all.length;
  const verifiedCount = all.filter(
    (r) => r.verificationStatus === "verified"
  ).length;
  const featured = getFeaturedResources();
  const perks = getPerkResources(6);
  const recent = getRecentlyAdded(6);
  const counts = getCategoryCounts();

  return (
    <div>
      {/* ───────────────────────────── Hero ───────────────────────────── */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div className="bg-dot-grid absolute inset-0" aria-hidden />
        <div
          className="absolute -top-32 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-scarlet-100/40 blur-3xl"
          aria-hidden
        />

        <div className="relative mx-auto max-w-3xl px-4 pb-12 pt-16 text-center sm:px-6 sm:pb-14 sm:pt-20">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-scarlet-600" aria-hidden />
            The unofficial Rutgers survival kit
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-[3.25rem] sm:leading-[1.08]">
            Find the right{" "}
            <span className="text-scarlet-600">Rutgers</span> resource.
            <span className="block">Fast.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Official portals, affiliated tools, student-built apps, guides, and
            perks — in one trusted place.
          </p>

          <div className="mx-auto mt-8 max-w-xl">
            <SearchBar />
          </div>

          {/* Trust indicators */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <HeroStat icon={Boxes} label={`${total} resources indexed`} />
            <HeroStat icon={LayoutGrid} label={`${CATEGORIES.length} categories`} />
            <HeroStat icon={BadgeCheck} label={`${verifiedCount} verified links`} />
            <HeroStat icon={GraduationCap} label="Built for Rutgers students" />
          </div>
        </div>

        {/* Compact trust strip — the source/ownership model in one glance */}
        <div className="relative border-t border-slate-100 bg-white/70 backdrop-blur-sm">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-x-6 gap-y-4 px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
            <TrustItem
              icon={Landmark}
              tone="bg-scarlet-50 text-scarlet-600"
              title="Official Rutgers"
              caption="Owned and maintained by Rutgers."
            />
            <TrustItem
              icon={Building2}
              tone="bg-blue-50 text-blue-600"
              title="Rutgers-affiliated"
              caption="Used or linked by Rutgers, often through a partner."
            />
            <TrustItem
              icon={Users}
              tone="bg-violet-50 text-violet-600"
              title="Community-made"
              caption="Built by students, clubs, alumni, or indie developers."
            />
            <TrustItem
              icon={BadgeCheck}
              tone="bg-emerald-50 text-emerald-600"
              title="Verified"
              caption="Checked recently, with last-verified dates where possible."
            />
          </div>
        </div>
      </section>

      {/* ─────────────────────── What are you trying to do? ────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <SectionHeading
          eyebrow="Quick start"
          title="What are you trying to do?"
          subtitle="Start from the problem — we'll point you at the right tool."
        />
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TASKS.map((task) => {
            const Icon = task.icon;
            return (
              <Link
                key={task.label}
                href={task.href}
                className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md hover:shadow-slate-200/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-scarlet-500 focus-visible:ring-offset-2"
              >
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600"
                  aria-hidden
                >
                  <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                </span>
                <span className="text-sm font-medium text-slate-800 transition-colors group-hover:text-scarlet-700">
                  {task.label}
                </span>
                <ArrowRight
                  className="ml-auto h-4 w-4 shrink-0 text-slate-300 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-scarlet-600"
                  aria-hidden
                />
              </Link>
            );
          })}
        </div>
      </section>

      {/* ─────────────────────────── Student Perks ─────────────────────── */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <SectionHeading
            eyebrow="Student Perks"
            title="Free & discounted for students"
            subtitle="Software, subscriptions, campus benefits, and student-only deals you might already have access to."
            href={`/browse?category=${encodeURIComponent("Student Perks")}`}
            linkLabel="View all perks"
          />
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {perks.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────────────────── Featured ─────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <SectionHeading
          eyebrow="Curated"
          title="Featured resources"
          subtitle="The essentials every Rutgers student should bookmark."
          href="/browse"
          linkLabel="Browse all"
        />
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      </section>

      {/* ─────────────────────────── Categories ────────────────────────── */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <SectionHeading
            eyebrow="Explore"
            title="Browse by category"
            subtitle="Every category is a student problem, not a department."
          />
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.name}
                  href={`/browse?category=${encodeURIComponent(cat.name)}`}
                  title={cat.name}
                  className="group flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md hover:shadow-slate-200/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-scarlet-500 focus-visible:ring-offset-2"
                >
                  <div
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105",
                      cat.tile
                    )}
                    aria-hidden
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900 transition-colors group-hover:text-scarlet-700">
                      {cat.name}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {counts[cat.name] ?? 0} resources
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─────────────────────────── Recently added ────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <SectionHeading
          eyebrow="Fresh"
          title="Recently added"
          subtitle="The latest tools submitted by students and staff."
          href="/browse"
          linkLabel="View all"
        />
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recent.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      </section>

      {/* ────────────────────────────── Submit CTA ─────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-slate-950">
          <div
            className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-scarlet-600/25 blur-3xl"
            aria-hidden
          />
          <div
            className="absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-slate-700/30 blur-3xl"
            aria-hidden
          />
          <div className="relative flex flex-col items-start gap-8 px-8 py-12 sm:px-12 sm:py-14 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-scarlet-400">
                Contribute
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Know a tool or perk we&apos;re missing?
              </h2>
              <p className="mt-3 leading-relaxed text-slate-400">
                Help the next Knight out. Submit an app, site, guide, bot, or
                student deal — we review every submission before it goes live.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/submit"
                className="inline-flex items-center gap-2 rounded-xl bg-scarlet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-scarlet-600/25 transition-colors hover:bg-scarlet-500"
              >
                Submit a resource
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                href="/browse"
                className="inline-flex items-center rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Browse the toolkit
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/** Tiny icon + label stat used under the hero search bar. */
function HeroStat({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
      <Icon className="h-3.5 w-3.5 text-slate-400" aria-hidden />
      {label}
    </span>
  );
}

/** One cell of the compact trust strip below the hero. */
function TrustItem({
  icon: Icon,
  tone,
  title,
  caption,
}: {
  icon: LucideIcon;
  tone: string;
  title: string;
  caption: string;
}) {
  return (
    <div className="flex items-start gap-2.5">
      <div
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
          tone
        )}
        aria-hidden
      >
        <Icon className="h-4 w-4" strokeWidth={1.75} />
      </div>
      <div>
        <p className="text-[13px] font-semibold text-slate-900">{title}</p>
        <p className="mt-0.5 text-xs leading-snug text-slate-500">{caption}</p>
      </div>
    </div>
  );
}

/** Shared section header: eyebrow + title + subtitle + optional link. */
function SectionHeading({
  eyebrow,
  title,
  subtitle,
  href,
  linkLabel,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-widest text-scarlet-600">
            {eyebrow}
          </p>
        )}
        <h2 className="mt-1.5 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          {title}
        </h2>
        {subtitle && <p className="mt-1.5 text-sm text-slate-500">{subtitle}</p>}
      </div>
      {href && linkLabel && (
        <Link
          href={href}
          className="group inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-slate-600 transition-colors hover:text-scarlet-600"
        >
          {linkLabel}
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden
          />
        </Link>
      )}
    </div>
  );
}
