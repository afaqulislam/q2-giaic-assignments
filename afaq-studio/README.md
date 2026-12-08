# AFAQ Studio

A boutique digital studio website built with **Next.js 14 (App Router)**, **TypeScript** and **Tailwind CSS**. The site pairs an editorial design system with real case studies, responsive typography and working contact and newsletter flows.

> **GIAIC — Quarter 2, Assignment 03**
> This project was built as Assignment 03 of the GIAIC program, assigned by **Sir Asharib Ali**.

## Highlights

- Cohesive editorial identity: warm paper, forest green and a soft lime accent
- Fluid, responsive typography with `clamp()` display sizes
- Shared navigation and footer across every route
- Accessible mobile menu with scroll lock, Escape handling and route-change closing
- Three complete case-study pages generated from a single typed data source
- Validated contact form with real client and server checks
- Validated newsletter signup wired to its own API route
- Sitemap page with privacy and terms sections and working anchor links
- Keyboard-friendly focus states, skip link, semantic landmarks and reduced-motion support

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 3.4 |
| Fonts | `next/font` — DM Sans and Instrument Serif |
| Linting | ESLint with `next/core-web-vitals` |
| Runtime | Node.js 18.17+ |

## Routes

| Route | Description |
| --- | --- |
| `/` | Studio home — selected work, services, process and testimonial |
| `/work` | Selected project index |
| `/work/[slug]` | Case studies for Meridian, Lumen and Fieldnote |
| `/about` | Studio story, values, team and milestones |
| `/contact` | Contact details, validated enquiry form and FAQ |
| `/footer` | Sitemap, privacy and terms |
| `/api/contact` | Validates and accepts contact form submissions |
| `/api/newsletter` | Validates and accepts newsletter signups |

## Getting started

**Requirements:** Node.js 18.17 or newer.

```bash
# install dependencies
npm install

# start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm run start
```

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates an optimised production build |
| `npm run start` | Serves the production build |
| `npm run lint` | Runs Next.js ESLint checks |

## Project structure

```text
src/
  app/
    about/page.tsx            Studio story and team
    api/contact/route.ts      Contact form endpoint
    api/newsletter/route.ts   Newsletter endpoint
    contact/page.tsx          Contact page and FAQ
    footer/page.tsx           Sitemap, privacy and terms
    work/page.tsx             Work index
    work/[slug]/page.tsx      Case-study pages (SSG)
    globals.css               Design tokens and utilities
    icon.svg                  Favicon
    layout.tsx                Shared shell, fonts and metadata
    page.tsx                  Home page
  components/
    ContactForm.tsx           Validated contact form
    Icons.tsx                 Inline SVG icon set
    Navbar.tsx                Responsive navigation
    NewsletterForm.tsx        Newsletter signup form
    ProjectArtwork.tsx        CSS/JSX project visuals
    ProjectCard.tsx           Reusable project card
    SiteFooter.tsx            Shared footer
  lib/
    projects.ts               Typed case-study content
```

## Design system

- **Palette:** warm paper (`#f4f1ea`), forest green (`#0e3b31`), deep ink (`#10211c`), moss, sage, clay and a lime accent (`#ccf27e`)
- **Typography:** Instrument Serif for display headings, DM Sans for UI and body copy
- **Layout:** `max-w-6xl` content shell with responsive spacing and fluid hero type
- **Components:** shared navbar, footer, project artwork, project cards, contact form and newsletter form

## Forms and API routes

Both forms validate on the client and are validated again on the server.

- `POST /api/contact` requires a name, a valid email and a short project description.
- `POST /api/newsletter` requires a valid email address.

Both routes return `{ "ok": true }` on success and a descriptive `400` response on invalid input. They include clearly marked integration points for connecting an email provider, CRM or mailing list in production. No credentials or secrets are required to run the project locally.

## Quality checks

- `npm run lint` passes with no warnings
- `npm run build` generates all static pages and both API routes
- Layout verified from **320px to 1440px** with no horizontal overflow
- Contact and newsletter flows tested end to end
- Mobile navigation, active states, anchor links and FAQ toggles tested in a real browser

## Deployment

The project builds cleanly for **Vercel** or any Node.js host:

```bash
npm run build
npm run start
```

No environment variables are required for the current build. When connecting a real email or CRM provider, add its credentials as environment variables and keep them out of version control.

## Author

**Afaq Ul Islam**

## Acknowledgements

Built for the **GIAIC** program — **Quarter 2, Assignment 03** — assigned by **Sir Asharib Ali**.

## License

Created for educational purposes as part of the GIAIC program. The code is available as a learning reference.
