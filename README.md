<div align="center">

# Q2 GIAIC Assignments

**A curated collection of Next.js projects built as part of the GIAIC Quarter 2 program.**

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=0b0d0e)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed-Vercel-000000?logo=vercel&logoColor=white)](https://vercel.com)

<br/>

[Live Demos](#-live-demos) · [Projects](#-projects) · [Tech Stack](#-tech-stack) · [Getting Started](#-getting-started) · [Author](#-author)

</div>

---

## About This Repository

This repository is a monorepo containing my **GIAIC (Governor's Initiative for Artificial Intelligence, Computing & Metaverse)** Quarter 2 assignments. Each project is a standalone Next.js application, independently deployable, and focused on applying real-world frontend engineering concepts — from clean component architecture and responsive design to typed data models, form handling, and production-ready UI.

> **Program:** Governor's Initiative for Artificial Intelligence, Computing & Metaverse (GIAIC)  
> **Quarter:** Q2 — Next.js  
> **Assigned by:** **Sir Asharib Ali**

---

## Live Demos

| # | Project | Description | Live URL |
|---|---------|-------------|----------|
| 01 | **Afaq Studio Portfolio** | Personal portfolio — clean B/W single-page design | [q2-giaic-assignment-01.vercel.app](https://q2-giaic-assignment-01.vercel.app) |
| 02 | **AFAQ Studio** | Boutique digital studio website with case studies & forms | [q2-giaic-assignment-02.vercel.app](https://q2-giaic-assignment-02.vercel.app) |
| 03 | **Student ID Cards** | GIAIC student identity card registry with export & print | [q2-giaic-assignment-03.vercel.app](https://q2-giaic-assignment-03.vercel.app) |

---

## Projects

### 01 — Afaq Studio Portfolio

> A clean, professional single-page portfolio with a premium black & white design system.

**Folder:** [`afaq-studio-portfolio/`](./afaq-studio-portfolio)  
**Live:** https://q2-giaic-assignment-01.vercel.app

A minimal, high-contrast portfolio built to demonstrate core Next.js App Router fundamentals. The entire experience lives on a single route with a sticky glassmorphic header, a hero/about section with feature cards and stats, and a polished footer — all driven by a handcrafted monochrome design system.

**Highlights**
- Single-page app (`/`) with sticky, blurred navigation
- Black & white design system with glassmorphism, shadows, and blur
- Dark/light mode via `prefers-color-scheme` (auto-inverted palette)
- Fully responsive (480px / 768px / 1024px breakpoints)
- SEO-ready metadata (OpenGraph, Twitter cards, manifest, icons)
- Accessible: semantic HTML, ARIA labels, focus states, reduced-motion support
- Strict TypeScript, zero `any`

**Tech:** Next.js 14.2 · React 18 · TypeScript 5 · CSS (custom design system) · Geist fonts

<details>
<summary><strong>Project structure</strong></summary>

```text
afaq-studio-portfolio/
├── app/
│   ├── layout.tsx          # Root layout + metadata + fonts
│   ├── page.tsx            # Single page: Header + About + Footer
│   ├── globals.css         # B/W design system, shadows, blur, animations
│   ├── manifest.ts         # Web app manifest
│   ├── opengraph-image.tsx # Generated OG/Twitter card
│   ├── icon.svg / apple-icon.png / favicon.ico
│   └── fonts/              # Geist Sans & Geist Mono
├── components/
│   ├── header.tsx          # Sticky nav + blur + branding
│   └── footer.tsx          # Social links + real-time year
├── next.config.mjs
├── tsconfig.json
└── package.json
```
</details>

---

### 02 — AFAQ Studio

> A boutique digital studio website with editorial design, real case studies, and working form flows.

**Folder:** [`afaq-studio/`](./afaq-studio)  
**Live:** https://q2-giaic-assignment-02.vercel.app

A multi-page studio site built with an editorial identity (warm paper, forest green, soft lime accent) and fluid typography. It includes a selected-work index, three fully written case studies generated from a single typed data source, a validated contact form with a real API route, and a newsletter signup — all wrapped in a shared, accessible layout.

**Highlights**
- Cohesive editorial design system: warm paper `#f4f1ea`, forest green `#0e3b31`, lime accent `#ccf27e`
- Fluid, responsive typography with `clamp()` display sizes
- 3 complete case-study pages (Meridian, Lumen, Fieldnote) via typed data + SSG
- Validated contact form (client + server) with `POST /api/contact`
- Newsletter signup with `POST /api/newsletter`
- Accessible mobile menu (scroll lock, Escape handling, route-close)
- Sitemap page with privacy and terms sections
- Keyboard-friendly focus states, skip link, semantic landmarks, reduced-motion support

**Routes**

| Route | Description |
|---|---|
| `/` | Studio home — selected work, services, process, testimonial |
| `/work` | Selected project index |
| `/work/[slug]` | Case studies (Meridian, Lumen, Fieldnote) |
| `/about` | Studio story, values, team, milestones |
| `/contact` | Contact details, enquiry form, FAQ |
| `/footer` | Sitemap, privacy and terms |
| `/api/contact` | Validates and accepts contact submissions |
| `/api/newsletter` | Validates and accepts newsletter signups |

**Tech:** Next.js 14.2 (App Router) · React 18 · TypeScript 5 · Tailwind CSS 3.4 · `next/font` (DM Sans & Instrument Serif)

<details>
<summary><strong>Project structure</strong></summary>

```text
afaq-studio/
├── src/
│   ├── app/
│   │   ├── page.tsx                 # Home
│   │   ├── about/page.tsx           # Studio story & team
│   │   ├── contact/page.tsx         # Contact + FAQ
│   │   ├── work/page.tsx            # Work index
│   │   ├── work/[slug]/page.tsx     # Case studies (SSG)
│   │   ├── footer/page.tsx          # Sitemap, privacy, terms
│   │   ├── api/contact/route.ts     # Contact endpoint
│   │   ├── api/newsletter/route.ts  # Newsletter endpoint
│   │   ├── layout.tsx               # Shared shell, fonts, metadata
│   │   └── globals.css              # Design tokens & utilities
│   ├── components/
│   │   ├── Navbar.tsx               # Responsive navigation
│   │   ├── SiteFooter.tsx           # Shared footer
│   │   ├── ContactForm.tsx          # Validated contact form
│   │   ├── NewsletterForm.tsx       # Newsletter signup
│   │   ├── ProjectCard.tsx          # Reusable project card
│   │   ├── ProjectArtwork.tsx       # CSS/JSX project visuals
│   │   └── Icons.tsx                # Inline SVG icon set
│   └── lib/
│       └── projects.ts              # Typed case-study content
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```
</details>

---

### 03 — Student ID Cards

> A GIAIC student identity-card registry with search, filters, QR verification, and print-ready two-sided export.

**Folder:** [`student-id-cards/`](./student-id-cards)  
**Live:** https://q2-giaic-assignment-03.vercel.app

A polished credential registry that follows the official GIAIC visual language — sky blue `#2EB6E8`, deep blue `#044E83`, Open Sans typography, and the GIAIC mark. Each card is a two-sided, flippable identity card with real artwork, a QR code on the reverse, and actions to copy the roll number, export a print-ready PNG (front above back), or print a single card / the whole registry.

**Highlights**
- Official-style two-sided card (front + reverse) with 3D flip
- Per-student themed SVG avatar + shared watermark, GIAIC branding
- QR code on reverse for roll-number verification (`qrcode.react`)
- Search by name, roll number, program, city, or center (`/` to focus, `Esc` to clear)
- Filter by program, sort by name/age/roll number, live result count
- Export a single card as a vertical, print-ready PNG (front above back, 3×)
- Print a single card or the full registry (A4 print styles, chrome hidden)
- Copy roll number to clipboard with toast feedback
- Light GIAIC paper background, sticky toolbar, staggered entry animation
- Accessible: semantic landmarks, labelled controls, keyboard focus, reduced-motion support
- Typed `Student` model with a single source of truth in `lib/students.ts`

**Tech:** Next.js 14.2 (App Router) · React 18 · TypeScript 5 · Tailwind CSS 3.4 · `qrcode.react` · `html-to-image` · sharp · local Open Sans

<details>
<summary><strong>Project structure</strong></summary>

```text
student-id-cards/
├── app/
│   ├── layout.tsx                  # Metadata, Open Sans, icons
│   ├── page.tsx                    # Server entry + background texture
│   ├── globals.css                 # GIAIC tokens, card styles, print CSS
│   ├── icon.png / apple-icon.png / favicon.ico
│   ├── components/
│   │   ├── student-directory.tsx   # Hero, stats, toolbar, grid, footer
│   │   ├── student-card.tsx        # Front/back artwork, flip, actions
│   │   ├── brand-mark.tsx          # GIAIC logo
│   │   ├── toaster.tsx             # Toast notifications
│   │   └── icons.tsx               # SVG icon set
│   └── fonts/                      # Open Sans (woff2)
├── lib/
│   ├── students.ts                 # Student data + tracks
│   ├── types.ts                    # Student / SortKey types
│   ├── card-export.ts              # PNG capture + print helpers
│   └── toast.ts                    # Toast dispatcher
├── public/images/
│   ├── giaic-logo.png
│   ├── card-watermark.png
│   └── avatars/*.svg
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```
</details>

---

## Tech Stack

| Layer | Used Across Projects |
|---|---|
| **Framework** | [Next.js 14](https://nextjs.org/) (App Router) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) (strict) |
| **UI Library** | [React 18](https://react.dev/) |
| **Styling** | Tailwind CSS 3.4 · Custom CSS design systems |
| **Fonts** | `next/font` / local fonts (Geist, DM Sans, Instrument Serif, Open Sans) |
| **Utilities** | `qrcode.react`, `html-to-image`, `sharp` (project-specific) |
| **Linting** | ESLint (`next/core-web-vitals`) |
| **Deployment** | [Vercel](https://vercel.com/) |

---

## Getting Started

Each project is independent. Run any of them locally with the steps below.

### Prerequisites

- **Node.js** 18.17+ (18+ recommended)
- **npm** 9+

### Run a project

```bash
# 1. Clone the repository
git clone https://github.com/afaqulislam/q2-giaic-assignments.git
cd q2-giaic-assignments

# 2. Pick a project
cd afaq-studio-portfolio        # or: afaq-studio | student-id-cards

# 3. Install dependencies
npm install

# 4. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available scripts (per project)

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint checks |

---

## Repository Structure

```text
q2-giaic-assignments/
├── afaq-studio-portfolio/   # Assignment 01 — Personal portfolio (B/W, single-page)
├── afaq-studio/             # Assignment 02 — Boutique studio site (multi-page)
├── student-id-cards/        # Assignment 03 — GIAIC student ID card registry
└── README.md                # You are here
```

---

## Assignment Context

These projects were built as part of the **GIAIC (Governor's Initiative for Artificial Intelligence, Computing & Metaverse)** program, **Quarter 2 (Next.js)**, assigned by **Sir Asharib Ali**.

The goal across these assignments was to practice real frontend engineering: App Router architecture, server/client component boundaries, TypeScript-first development, responsive and accessible UI, reusable component design, and shipping production-ready builds to Vercel.

---

## Author

**Afaq Ul Islam**

- GitHub: [@afaqulislam](https://github.com/afaqulislam)
- LinkedIn: [afaqulislam](https://www.linkedin.com/in/afaqulislam)
- Email: [afaqulislam707@gmail.com](mailto:afaqulislam707@gmail.com)

---

## Acknowledgements

- **Sir Asharib Ali** — for the assignments, guidance, and mentorship throughout GIAIC Q2.
- **GIAIC** — Governor's Initiative for Artificial Intelligence, Computing & Metaverse.

---

<div align="center">

Built with Next.js &nbsp;·&nbsp; Deployed on Vercel &nbsp;·&nbsp; Made for GIAIC Q2

</div>
