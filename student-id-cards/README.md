# Student Identity Cards — GIAIC Assignment 04

An unofficial demo student identity-card registry built for the **Governor
Sindh Initiative for Artificial Intelligence, Web 3.0 & Metaverse (GIAIC)**.
The cards follow the official GIAIC/Q2 visual language — sky blue `#2EB6E8`,
deep blue `#044E83`, Open Sans typography, the extracted GIAIC mark, and a
two-sided credential layout. This repository is **Assignment 04** from the
GIAIC program, assigned by **Sir Asharib Ali**.

Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**,
`qrcode.react` and `html-to-image`.

## Features

**Card artwork**

- Front: blue top/bottom rules, fine black side edges, a per-student themed
  profile illustration, the shared faint portrait watermark from the supplied
  card, the eight GIAIC credential fields, signature rule and caption, and the
  grey `Q2` flag.
- Reverse: blue rules, the oversized `Q2` mark, the six-line Governor Sindh
  initiative block, a roll-number QR, and a faint GIAIC logo watermark.
- 3D flip between front and back (`Flip` action on every card).
- Minimal SVG artwork with locally themed avatars — no remote image
  dependencies.

**Registry**

- Search by name, roll number, program, city or center (`/` shortcut, `Esc`
  clears).
- Filter by program, sort by name, age or roll number.
- Live result count, reset filters and a dedicated empty state.
- Responsive `1 / 2 / 3` column card wall.

**Export and print**

- **PNG** — a vertical, print-ready image with the **front above the back**,
  captured at 3× and containing only the card artwork.
- **Print** — a single card or the whole registry, with A4 print styles that
  hide all app chrome and place both faces upright on the page.
- **Copy** — roll number to clipboard with a toast confirmation.

**Craft**

- Light GIAIC paper background with a faint logo ghost, sticky white toolbar,
  sky-blue accents and deep-blue ink.
- Staggered entry animation, hover lift, `prefers-reduced-motion` support,
  semantic landmarks, labelled controls and keyboard focus states.
- Real-time year and month in the header/footer.
- Footer social links to LinkedIn, GitHub and X, plus a GIAIC app icon.
- Typed `Student` model; single source of truth in `lib/students.ts`.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). For production:

```bash
npm run build
npm start
```

## Project structure

```
app/
  layout.tsx                     Metadata, Open Sans, icons, favicon
  page.tsx                       Server entry + background texture
  globals.css                    GIAIC tokens, card styles, print CSS
  icon.png                       GIAIC app icon / favicon
  apple-icon.png                 Apple touch icon
  favicon.ico                    Browser favicon
  components/
    student-directory.tsx        Hero, stats, toolbar, grid, footer
    student-card.tsx             Official front/back artwork, flip and actions
    brand-mark.tsx               GIAIC logo
    toaster.tsx                  Toast notifications
    icons.tsx                    Thin-line SVG icon set
lib/
  students.ts                    Student data (edit here) + tracks helper
  types.ts                       Student / SortKey types
  card-export.ts                 Vertical PNG capture + single-card print helpers
  toast.ts                       Event-based toast dispatcher
public/images/
  giaic-logo.png                 Extracted official mark
  card-watermark.png             Shared faint portrait watermark
  avatars/*.svg                  Themed profile illustrations
app/fonts/
  OpenSans-Variable*.woff2       Local Open Sans (regular + italic)
```

## Adding a student

Edit `lib/students.ts`:

```ts
{
  id: "new-student",
  name: "NEW STUDENT",
  age: 18,
  rollNumber: "00270000",
  distanceLearning: "No",
  city: "Karachi",
  center: "Governer House Karachi",
  campus: "Main",
  daysTime: "Sunday - 06:00 PM - 09:00 PM",
  batch: "1",
  track: "Web 3.0 & Metaverse",
}
```

Then add a matching themed SVG at `public/images/avatars/new-student.svg`.
The faint front watermark is shared by every card, so no extra asset is needed.
`Governer House Karachi` is retained verbatim from the supplied source card.

## Notes

- The first student reproduces the supplied GIAIC card; the remaining entries
  are demo records — replace or remove them in `lib/students.ts`.
- Roll numbers, cities, schedules and ages for the demo entries are
  placeholders and do not represent an official GIAIC issuance.
- Card and interface typography are local Open Sans (latin subset).

## Author

**Afaq Ul Islam** — GIAIC Assignment 04, assigned by **Sir Asharib Ali**.

## GitHub ready

- No environment variables or external services are required.
- `.gitignore` excludes dependencies, build output and local files.
- Metadata, canonical URL, Open Graph/Twitter tags, favicon/app icon, README
  and an MIT license are included.
