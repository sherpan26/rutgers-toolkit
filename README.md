# Rutgers Toolkit 🪶

A student-built **resource discovery hub** for Rutgers. Search, filter, and
discover the best Rutgers apps, websites, guides, browser extensions, bots, and
official links — all in one clean, fast place. Think _Product Hunt × campus
survival guide_.

> Not affiliated with or endorsed by Rutgers University.

## ✨ Features

- **Home** — hero search, popular categories, featured + recently-added resources.
- **Browse** — instant client-side search with category / source / type / platform /
  verification filters, URL-synced for shareable deep links, with live result counts
  and a friendly empty state.
- **Trust model** — categories describe the *student problem*; a separate
  source/ownership axis (Official Rutgers · Rutgers-affiliated · Community-made ·
  Third-party) plus verification status (Verified · Unverified · Deprecated)
  tells students who maintains each resource and how fresh the link is.
- **Student Perks** — a first-class category for free access, discounts,
  licenses, and campus freebies. Perk resources carry optional `perkType`,
  `eligibility`, `redemptionMethod`, and `expiresAt` fields that surface on
  cards ("How to claim: …"), the detail page, and the submit form.
- **Resource detail** — full description, platforms, tags, verification + last-checked
  status, "Visit tool", a "Report broken link" action, and related alternatives.
- **Submit** — a frontend-only suggestion form with validation and a success state.
- Fully **mobile responsive**, accessible, and statically generated.

## 🧱 Tech stack

- [Next.js 16](https://nextjs.org/) (App Router) + React 19
- TypeScript
- Tailwind CSS v4 (CSS-first `@theme` config)
- [lucide-react](https://lucide.dev/) for icons
- Local mock data today → Supabase later (only `src/data/resources.ts` changes)

## 🚀 Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (statically renders every resource page)
npm run start    # serve the production build
```

## 📁 Project structure

```
src/
├── app/
│   ├── layout.tsx              # Navbar + Footer shell, fonts, metadata
│   ├── globals.css             # Tailwind v4 theme tokens (Rutgers scarlet)
│   ├── page.tsx                # Home
│   ├── browse/page.tsx         # Browse (server) → BrowseClient island
│   ├── submit/page.tsx         # Submit (server) → SubmitForm island
│   ├── resource/[slug]/page.tsx# Detail (SSG via generateStaticParams)
│   └── not-found.tsx           # 404
├── components/                 # Navbar, Footer, Badge, ResourceCard,
│                               #   SearchBar, BrowseClient, SubmitForm, …
├── data/resources.ts           # 36 mock resources + typed query helpers
└── lib/                        # types, category/source/type/perk metadata, utils
```

## 🧭 Architecture notes

- **One source of truth for data.** Components only import the helper functions at
  the bottom of `src/data/resources.ts` (`getResourceBySlug`, `filterResources`, …).
  Swapping in Supabase later means reimplementing just those — the UI is untouched.
- **Server pages + client islands.** Pages are server components; only the pieces that
  need interactivity (`BrowseClient`, `SubmitForm`, `SearchBar`, `ReportBrokenLink`)
  are `"use client"`. Deep links like `/browse?category=Food` work server-side.
- **Design tokens in CSS.** Tailwind v4 registers the Rutgers `scarlet` palette via
  `@theme` in `globals.css`, so brand color stays consistent and single-sourced.

## 🗺️ Roadmap (intentionally not built yet)

- Supabase for persistence + real submissions
- User accounts, saved resources, and upvotes
- Admin review queue for submissions
