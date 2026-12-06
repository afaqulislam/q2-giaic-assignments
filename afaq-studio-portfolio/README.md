<div align="center">

# Afaq Studio Portfolio

A clean, professional single-page portfolio built with **Next.js 14**, **React 18**, and **TypeScript**. Features a black & white design system with smooth shadows, backdrop blur effects, and full responsive layout.

[![Next.js](https://img.shields.io/badge/Next.js-14.2.13-black?logo=next.js&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Build](https://img.shields.io/badge/build-passing-brightgreen)](https://github.com/afaqulislam)
</div>

---

## Overview

**Afaq Studio** is a professional portfolio website demonstrating modern web development practices. The site is intentionally simple: exactly **3 sections** - **Header**, **About**, and **Footer** - with a premium black & white aesthetic, glassmorphism shadows, backdrop blur, and smooth micro-animations.

### Key Highlights

- **Single-page app** - one route (`/`), instant navigation
- **Black & white design system** - monochrome palette with no gradients
- **Shadow + Blur** - `backdrop-filter`, `box-shadow`, `text-shadow`, glass effects
- **Fully responsive** - mobile, tablet, desktop, 480px/768px/1024px breakpoints
- **Dark/Light mode** - automatic via `prefers-color-scheme`, inverted palette
- **SEO ready** - full Next.js `metadata`, OpenGraph, Twitter cards, robots
- **Accessibility** - semantic HTML, ARIA labels, `prefers-reduced-motion`, focus states
- **Type-safe** - strict TypeScript, zero `any`, clean props interfaces
- **Production ready** - `npm run build` passes, no lint errors

---

## Project Structure

```
afaq-studio-portfolio/
├── app/
│   ├── layout.tsx          # Root layout + metadata + fonts (Geist Sans/Mono)
│   ├── page.tsx            # Single page: Header + About + Footer
│   ├── globals.css         # Complete B&W design system + shadows + blur
│   ├── favicon.ico         # Site favicon (multi-size ICO)
│   ├── icon.svg            # SVG favicon (Next.js auto-serves)
│   ├── apple-icon.png      # Apple touch icon 180x180 (Next.js auto-serves)
│   ├── manifest.ts         # Web app manifest (PWA icons, theme colors)
│   ├── opengraph-image.tsx # Generated 1200x630 OG/Twitter card (next/og)
│   └── fonts/
│       ├── GeistVF.woff    # Variable font
│       └── GeistMonoVF.woff# Mono variable font
├── public/
│   ├── icon-192.png        # PWA icon 192x192
│   ├── icon-512.png        # PWA icon 512x512
│   └── icon-maskable-512.png # PWA maskable icon 512x512
├── components/
│   ├── header.tsx          # Sticky nav + blur + branding + links
│   └── footer.tsx          # Brand + social links + real-time year
├── .eslintrc.json          # ESLint: next/core-web-vitals
├── next.config.mjs         # Next.js configuration
├── next-env.d.ts           # Next.js TypeScript shim
├── package.json            # Scripts + dependencies
├── package-lock.json       # Locked dependency tree
├── tsconfig.json           # Strict TypeScript + @/* path alias
├── .gitignore              # Git ignore rules (node_modules, .next, env, …)
└── README.md               # This file
```

---

## Getting Started

### Prerequisites

- **Node.js** >= 18
- **npm** >= 9

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Hot reload + Turbopack enabled.

### Build (Production)

```bash
npm run build
```

### Start (Production Server)

```bash
npm run start
```

### Lint

```bash
npm run lint
```

---

## Features in Detail

### 1. Header (`components/header.tsx`)

- **Sticky** top navigation (`position: sticky; top: 0`)
- **Backdrop blur** + semi-transparent background
- **Branding**: `Afaq Studio` + custom SVG logo
- **Nav links**: Home, About
- **Smooth underline** hover animation (`::after` + `width` transition)
- Fully responsive, hides brand text on small screens

### 2. About (`app/page.tsx` main section)

- **Gradient-free** monochrome typography
- **Hero**: large title, subtitle, professional description
- **3 feature cards**: Experience, Skills, Goal
- **Glassmorphism cards**: `backdrop-filter`, `rgba` borders, hover lift + shadow glow
- **Top border reveal** on hover (`::before` opacity)
- **4 stats**: `3+` Years, `20+` Projects, `100%` Satisfaction, `24/7` Support
- **Staggered entrance** animations (`fadeInUp` + delays)
- Responsive 3-col → 2-col → 1-col grid

### 3. Footer (`components/footer.tsx`)

- **Brand**: `Afaq Studio` + SVG logo
- **Real-time copyright year**: `new Date().getFullYear()`
- **Social links** with blurred circles + hover lift:
  - **Email**: `mailto:afaqulislam707@gmail.com`
  - **LinkedIn**: `https://www.linkedin.com/in/afaqulislam`
  - **GitHub**: `https://github.com/afaqulislam`
- `target="_blank"` + `rel="noopener noreferrer"` on external links
- `aria-label` + `title` on all social links

### Design System (`app/globals.css`)

**Palette (dark default):**
```css
--bg: #000000;          /* pure black */
--bg-secondary: #0a0a0a;
--bg-card: #111111;
--fg: #ffffff;          /* pure white */
--fg-muted: #a3a3a3;    /* gray */
--fg-dim: #525252;      /* darker gray */
--primary: #ffffff;
--border: #1f1f1f;
--border-light: #404040;
```

**Shadows:**
```css
--shadow-sm: 0 1px 3px rgba(255,255,255,0.05);
--shadow-md: 0 4px 12px rgba(255,255,255,0.08);
--shadow-lg: 0 10px 30px rgba(255,255,255,0.12);
--shadow-glow: 0 0 50px rgba(255,255,255,0.1);
```

**Blur:**
```css
--blur: blur(12px);
--blur-lg: blur(24px);
```

**Light mode** auto-inverts via `@media (prefers-color-scheme: light)`.

**Animations:** `fadeInUp`, smooth `transition`, `prefers-reduced-motion` support.

**Typography:** `Inter`, system font stack, `clamp()` responsive scaling, tight `-0.03em` letter-spacing.

---

## Contact

**Afaq Ul Islam** - Full-stack Developer

- **Email**: [afaqulislam707@gmail.com](mailto:afaqulislam707@gmail.com)
- **LinkedIn**: [linkedin.com/in/afaqulislam](https://www.linkedin.com/in/afaqulislam)
- **GitHub**: [github.com/afaqulislam](https://github.com/afaqulislam)

---

## Assignment

This project is an assignment created as part of the **GIAIC** (Governor's Initiative for Artificial Intelligence and Cloud Computing) class, given by **Sir Asharib Ali**.

> **GIAIC** - Governor's Initiative for Artificial Intelligence and Cloud Computing
>
> **Instructor**: Sir Asharib Ali
>
> This assignment demonstrates core Next.js concepts: App Router, Server Components, TypeScript, CSS Modules, responsive design, and professional UI/UX principles.

---

<div align="center">

Built with Next.js + React + TypeScript

Afaq Studio © 2026

</div>