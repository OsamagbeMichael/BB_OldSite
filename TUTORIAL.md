# Build blueprint-studio yourself: step by step

This is how the bytes.and.blueprints studio site was made, in the order a freelance designer would do it for a client. You start from an empty folder and finish with the same site.

**How to use it**
- **Do the steps in order.** Each step says why, then what to do, then gives a **Check**. Don't move on until the check passes.
- **Type the code, don't paste it.** Typing is slower, but it's how the patterns stick. Paste only the long data lists (photo IDs, copy).
- **Each step's code is the real code from the finished site**, copied straight from the files. So if you follow along, you get exactly what's at `~/Projects/bb-sites/blueprint-studio`.
- **If you get stuck,** compare your file with the same file in the finished project. Or ask Claude for one hint.

**Time:** about 2 hours for steps 1–3 (design) and about 6–8 hours for steps 4–11 (code), spread over a few days.

| # | Step | Freelance stage |
|---|---|---|
| 1 | Write the brief | Discovery |
| 2 | Study the reference and pick your twist | Direction |
| 3 | Design the system and the hero in Figma | Design |
| 4 | Create the project | Build |
| 5 | Colours, fonts and the page shell | Build |
| 6 | Put all the words and photos in one file | Build |
| 7 | The header | Build |
| 8 | The hero: placed, then bouncing, then see-through | Build + motion |
| 9 | The scroll-opened chapters | Build + motion |
| 10 | The lower half and smooth scroll | Build |
| 11 | Test, then hand over | QA + launch |

---

## Step 1. Write the brief (Discovery)

**Why:** every client job starts with a brief. It stops you designing the wrong thing, and it's what you point to when the client asks for "just one more page".

Here the client is your own studio, but write the brief as if it were someone else's. Create `brief.md` anywhere you like and answer:

```
Client: bytes.and.blueprints (software studio)
Goal of the site: look credible and calm; get project enquiries; collect emails for a build log.
Who visits: small-business owners and founders, mostly on phones.
Sites they like: floema.com, because it's quiet and editorial, photos do the talking, and there's one line per screen.
Pages: one long home page. Sections: hero, 5 sector chapters, studio, sector list, quote, process, newsletter, footer.
Content we have: words yes; photos no (use Unsplash for now).
Must work on: a cheap Android phone on mobile data.
Out of scope: blog, client login, payments.
```

**Check:** if someone else read your brief, could they say what the site is for and what's not included?

---

## Step 2. Study the reference and pick your twist (Direction)

**Why:** the client said "like floema". Your job is to copy the *feeling*, not the site. Break the reference into elements, keep the ones that make the feeling, and change everything else.

1. Open floema.com. Scroll it twice, once slowly and once fast.
2. Write down **what creates the feeling**. Here's what was taken:
   - a quiet page with lots of empty space, and one headline in the middle of the hero
   - small photos scattered around that headline
   - full-screen photo "chapters", one sector per screen, numbered `01 / 05`
   - rounded pill buttons in the nav
   - small uppercase labels
   - a big coloured footer with a giant mark
3. Write down **what you change, so it's yours**:
   - **Colours:** bone `#eceeea`, ink `#0f1724`, cobalt `#2340d9`. Not floema's.
   - **Fonts:** General Sans plus IBM Plex Mono. The mono labels are the "blueprint" voice.
   - **Words, photos and sectors:** all your own (logistics, hospitality, agriculture, energy, healthcare).
   - **The twist:** the photos *bounce around*, and where one crosses the headline it turns half see-through. Floema doesn't do this.
4. Add one row per borrowed element to `~/Desktop/Website Building/DESIGN-LOG.md`. (This one is already logged.)

**Check:** you could explain to a client in one sentence how your site differs from floema.

---

## Step 3. Design the system and the hero in Figma (Design)

**Why:** clients approve pictures, not code. And deciding colours and type once stops you making 50 small decisions while you code.

In Figma (the free plan is enough):
1. **Colour styles:** `bone` `#eceeea`, `bone-2` `#e1e4df`, `ink` `#0f1724`, `ink-soft` `#4a5262`, `cobalt` `#2340d9`.
2. **Text styles:**
   - `Headline`: General Sans Medium, 64 px, line height 102%, letter spacing −3.5%.
   - `Body`: General Sans Regular, 15 px, line height 145%.
   - `Label`: IBM Plex Mono, 11 px, uppercase, letter spacing 8%.
   - (Install General Sans from fontshare.com and IBM Plex Mono from Google Fonts first.)
3. **Two frames:** `Phone` 390 × 844 and `Desktop` 1440 × 900. In each:
   - a bone background
   - the headline "Software designed to run, / and keep on running." centred
   - 10–19 small 4:5 photo rectangles (48–104 px wide) scattered around it
   - the wordmark top left
   - pill links and an ink "Start a project" pill top right
   - "Built to last" and "Scroll to explore ↓" as labels along the bottom
4. **One chapter frame:** a full-screen photo with a dark gradient on the left, `01 / 05` top left, a cobalt tag pill, one sentence, and a bone pill button.
5. Show the client (here, yourself). Change one thing you don't like before writing any code.

**Check:** every colour and text in your frames uses a style, with no one-off values. Those style names become the code tokens in step 5.

---

## Step 4. Create the project (Build)

**Why:** Next.js gives you pages, image optimisation and a dev server for free. Tailwind lets you style in the markup using your tokens.

In Terminal:

```bash
cd ~/Projects/bb-sites
```
Moves into your sites folder. It changes nothing.

```bash
npx create-next-app@latest blueprint-mine --ts --tailwind --eslint --app --src-dir
```
- **`npx create-next-app@latest`:** downloads and runs the official Next.js project maker.
- **`blueprint-mine`:** the new folder it creates. Your copy is called `blueprint-mine` so it never touches the finished `blueprint-studio`.
- **The flags:**
  - `--ts`: TypeScript.
  - `--tailwind`: Tailwind CSS.
  - `--eslint`: the code checker.
  - `--app`: the App Router.
  - `--src-dir`: puts the code in `src/`.
- **If it asks more questions**, press Enter to accept the defaults.
- **Safe to run:** it only creates a new folder and refuses to run if that folder already exists, so it can't overwrite anything. To undo it, delete the folder.

```bash
cd blueprint-mine && npm install lenis
```
Goes into the project and adds **Lenis**, the small library that makes scrolling feel weighted. It only adds files to `node_modules` and one line to `package.json`.

```bash
npm run dev
```
Starts the site at http://localhost:3000. Leave it running in its own Terminal tab. Ctrl + C stops it.

Now open `next.config.ts` and make it match this:

`next.config.ts`:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Lets a phone on the same wifi load the dev server. This is the Mac's
  // wifi address; if the router hands out a new one, update it here.
  allowedDevOrigins: ["192.168.1.50"],
  images: {
    // Stock photos are hot-linked from Unsplash until we have our own.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
```

- **`images.remotePatterns`:** lets Next.js load and resize photos from Unsplash. Without it, every photo errors.
- **`allowedDevOrigins`:** lets your phone open the dev site. Replace `192.168.1.50` with the **Network** address that `npm run dev` prints.
- **`cacheComponents`, `partialPrefetching` and `turbopack`:** the project maker already wrote these. Leave them.

After changing `next.config.ts`, stop the dev server (Ctrl + C) and run `npm run dev` again.

**Check:** http://localhost:3000 shows the default Next.js page with no errors in the Terminal.

---

## Step 5. Colours, fonts and the page shell (Build)

**Why:** this is your Figma system turned into code. Every colour after this is `bg-bone`, `text-ink` or `text-cobalt`, never a raw hex.

Replace everything in `src/app/globals.css` with the start of the file:

```css
@import "tailwindcss";
@import "lenis/dist/lenis.css";

/* Three colours: a cool bone page, deep ink type, one cobalt accent. */
@theme {
  --color-bone: #eceeea;
  --color-bone-2: #e1e4df;
  --color-ink: #0f1724;
  --color-ink-soft: #4a5262;
  --color-cobalt: #2340d9;
  --font-sans: "General Sans", ui-sans-serif, system-ui, sans-serif;
  --font-mono: var(--font-plex-mono), ui-monospace, monospace;
  --ease-out-soft: cubic-bezier(0.22, 1, 0.36, 1);
}

html {
  background: var(--color-bone);
  color: var(--color-ink);
}

body {
  font-family: var(--font-sans);
  font-size: 15px;
  line-height: 1.45;
  -webkit-font-smoothing: antialiased;
}

::selection {
  background: var(--color-cobalt);
  color: var(--color-bone);
}

/* Small uppercase mono labels: the "blueprint" voice. */
.label {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
```

- **`@theme`:** Tailwind turns each `--color-x` into classes like `bg-x` and `text-x`, so `--color-cobalt` gives you `bg-cobalt` and `text-cobalt`.
- **`.label`:** the small mono uppercase style. You'll put it on dozens of elements.
- **`--ease-out-soft`:** the one easing curve used for every movement on the site. One curve makes the motion feel like one designer made it.

Replace `src/app/layout.tsx`:

`src/app/layout.tsx`:

```tsx
import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "bytes.and.blueprints — Software designed to run, built to last",
  description:
    "A small software studio. We draw the blueprint, write the bytes, and keep it running for logistics, hospitality, agriculture, energy and healthcare.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={plexMono.variable}>
      <head>
        {/* General Sans from Fontshare: free for commercial use. */}
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600&display=swap"
        />
      </head>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
```

- **IBM Plex Mono** comes from `next/font/google`, which downloads it at build time and serves it from your own site (fast, and no Google request from visitors).
- **General Sans** isn't on Google Fonts, so it's linked from Fontshare.
- **`<SmoothScroll />`** doesn't exist yet. Create `src/components/SmoothScroll.tsx` now:

`src/components/SmoothScroll.tsx`:

```tsx
"use client";

import { useEffect } from "react";
import Lenis from "lenis";

// Weighted, slightly lazy scrolling. Off for people who ask for less motion.
export default function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.085, anchors: true });
    return () => lenis.destroy();
  }, []);
  return null;
}
```

- **`"use client"`:** this code runs in the browser. Lenis needs the window.
- **The reduced-motion check:** if the visitor's phone asks for less motion, smooth scrolling is skipped. Every motion on this site respects that setting.

Finally, replace `src/app/page.tsx` with a placeholder for now:

```tsx
export default function Home() {
  return <main className="p-8"><p className="label">It works</p><h1 className="text-6xl font-medium text-cobalt">Software designed to run</h1></main>;
}
```

**Check:** the page background is bone, "It works" is small mono capitals, and the headline is cobalt in General Sans. If the headline looks like Arial, the Fontshare link is wrong.

---

## Step 6. Put all the words and photos in one file (Build)

**Why:** clients change words constantly. If every word lives in one file, a change is one edit and the components never break. It's also how you'd later move the content into a CMS or database.

Create `src/lib/content.ts`. This is the one file you can paste: it's data, not logic.

`src/lib/content.ts`:

```ts
// Every word and photo on the page lives here, so the components stay about layout.
// Photos are Unsplash stock (free to use). Swap the ids for our own shots later.

export const img = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Studio", href: "#studio" },
  { label: "Process", href: "#process" },
  { label: "Journal", href: "#journal" },
];

// Small photos that bounce around the hero. x/y are the start position
// (% of the hero), w is width in px, s sets the speed. d is unused for now.
export const heroThumbs = [
  // Top band: shows on every screen.
  { id: "1586528116311-ad8dd3c8310d", x: 5, y: 9, w: 96, s: 0.55, d: 0.6, alt: "Warehouse aisles" },
  { id: "1625246333195-78d9c38ad449", x: 21, y: 22, w: 64, s: 0.3, d: 0.3, alt: "Young maize plants" },
  { id: "1501785888041-af3ef285b470", x: 32, y: 5, w: 56, s: 0.65, d: 0.4, alt: "Boat on a mountain lake" },
  { id: "1497435334941-8c899ee9e8e9", x: 45, y: 17, w: 72, s: 0.45, d: 0.5, alt: "Solar farm from above" },
  { id: "1449824913935-59a10b8d2000", x: 59, y: 5, w: 52, s: 0.25, d: 0.3, alt: "City street" },
  { id: "1542314831-068cd1dbfeeb", x: 69, y: 24, w: 68, s: 0.5, d: 0.6, alt: "Hotel pool at night" },
  { id: "1558494949-ef010cbdcc31", x: 82, y: 8, w: 88, s: 0.7, d: 0.8, alt: "Server rack cabling" },
  { id: "1530026405186-ed1f139313f8", x: 93, y: 27, w: 48, s: 0.35, d: 0.4, alt: "Anatomy model" },
  // Middle sides: big screens only, so they never sit on the headline.
  { id: "1581091226825-a6a2a5aee158", x: 4, y: 44, w: 68, s: 0.4, d: 0.5, alt: "Engineer at a workstation" },
  { id: "1461749280684-dccba630e2f6", x: 13, y: 58, w: 52, s: 0.6, d: 0.7, alt: "Code on a screen" },
  { id: "1523348837708-15d4a09cfac2", x: 87, y: 42, w: 70, s: 0.35, d: 0.4, alt: "Seedlings in pots" },
  { id: "1509391366360-2e959784a276", x: 79, y: 58, w: 56, s: 0.55, d: 0.6, alt: "Solar panels under a cloudy sky" },
  // Bottom band: shows on every screen.
  { id: "1551288049-bebda4e38f71", x: 7, y: 74, w: 92, s: 0.5, d: 0.6, alt: "Analytics dashboard" },
  { id: "1416879595882-3373a0480b5b", x: 23, y: 85, w: 56, s: 0.3, d: 0.3, alt: "Trowel in soil" },
  { id: "1520607162513-77705c0f0d4a", x: 35, y: 71, w: 48, s: 0.2, d: 0.2, alt: "Hands over a laptop" },
  { id: "1581092160562-40aa08e78837", x: 48, y: 83, w: 60, s: 0.45, d: 0.3, alt: "Drawing plans" },
  { id: "1566073771259-6a8506099945", x: 61, y: 72, w: 64, s: 0.6, d: 0.5, alt: "Resort pool deck" },
  { id: "1578575437130-527eed3abbec", x: 74, y: 84, w: 104, s: 0.65, d: 0.7, alt: "Container ship at port cranes" },
  { id: "1576091160399-112ba8d25d1d", x: 90, y: 71, w: 58, s: 0.4, d: 0.5, alt: "Doctor holding a phone" },
];

export type Chapter = {
  n: string;
  sector: string;
  tag: string;
  line: string;
  cta: string;
  photo: string;
  alt: string;
  file: { title: string; thumb: string };
};

export const chapters: Chapter[] = [
  {
    n: "01",
    sector: "Logistics & cold storage",
    tag: "Logistics",
    line: "Live tracking, cold-room alerts and routes that keep goods moving and cold.",
    cta: "See the logistics builds",
    photo: "1494412574643-ff11b0a5c1c3",
    alt: "Aerial view of a container port",
    file: { title: "Blueprint 01", thumb: "1586528116311-ad8dd3c8310d" },
  },
  {
    n: "02",
    sector: "Tourism & hospitality",
    tag: "Hospitality",
    line: "Direct booking sites and guest concierge that keep the commission at home.",
    cta: "See the hospitality builds",
    photo: "1566073771259-6a8506099945",
    alt: "Resort pool deck at dusk",
    file: { title: "Blueprint 02", thumb: "1542314831-068cd1dbfeeb" },
  },
  {
    n: "03",
    sector: "Agriculture & food",
    tag: "Agriculture",
    line: "Farm-to-buyer orders and batch records, from the field to the last invoice.",
    cta: "See the agriculture builds",
    photo: "1500382017468-9049fed747ef",
    alt: "Wheat field at sunrise",
    file: { title: "Blueprint 03", thumb: "1625246333195-78d9c38ad449" },
  },
  {
    n: "04",
    sector: "Energy",
    tag: "Energy",
    line: "Solar sizing, usage dashboards and battery alerts before the lights go out.",
    cta: "See the energy builds",
    photo: "1509391366360-2e959784a276",
    alt: "Rows of solar panels",
    file: { title: "Blueprint 04", thumb: "1497435334941-8c899ee9e8e9" },
  },
  {
    n: "05",
    sector: "Healthcare",
    tag: "Healthcare",
    line: "Bookings, results and stock alerts that give clinics their afternoons back.",
    cta: "See the healthcare builds",
    photo: "1576091160399-112ba8d25d1d",
    alt: "Doctor holding a phone",
    file: { title: "Blueprint 05", thumb: "1530026405186-ed1f139313f8" },
  },
];

export const notes = [
  {
    title: "Why the driver's phone is the hardest screen",
    date: "December 2, 2026",
    tag: "Field note",
    photo: "1449824913935-59a10b8d2000",
  },
  {
    title: "Drawing the blueprint before writing a line",
    date: "November 25, 2026",
    tag: "Process",
    photo: "1581092160562-40aa08e78837",
  },
];

export const builds = [
  {
    name: "Live rider tracking",
    sector: "Logistics",
    photo: "1578575437130-527eed3abbec",
    specs: [
      { k: "Stack", v: ["Next.js", "Postgres"], more: 2 },
      { k: "Status", v: ["In build"] },
    ],
  },
  {
    name: "Cold-room alerts",
    sector: "Cold storage",
    photo: "1586528116311-ad8dd3c8310d",
    specs: [
      { k: "Stack", v: ["Python", "SMS"], more: 1 },
      { k: "Status", v: ["Blueprint"] },
    ],
  },
];

export const process = [
  {
    step: "Blueprint",
    text: "Mapping the problem in plain words: who loses time, where, and what it costs.",
    photo: "1581092160562-40aa08e78837",
  },
  {
    step: "Build",
    text: "Writing the software, tested on the slow phones and weak signal it will meet.",
    photo: "1461749280684-dccba630e2f6",
  },
  {
    step: "Run",
    text: "Shipping it to the cloud and watching it until it runs without us.",
    photo: "1558494949-ef010cbdcc31",
  },
];
```

- **`img(id, w)`:** builds an Unsplash URL from a photo id at a given width. Small squares ask for 320 px and full-screen photos for 2000 px, so phones don't download giant images.
- **`heroThumbs`:** each square's start position (`x`, `y` as % of the hero), width `w` and speed `s`. Squares are listed in bands, so the middle ones can be hidden on phones.
- **`export type Chapter`:** TypeScript checks every chapter has all its fields. Forget `alt` and the editor goes red.

**Check:** the Terminal shows no errors. (Nothing visible changes yet.)

---

## Step 7. The header (Build)

**Why:** a quiet toolbar. Wordmark on the left, pill links on the right, and it stays on screen while you scroll.

Create `src/components/Header.tsx`:

`src/components/Header.tsx`:

```tsx
import { nav } from "@/lib/content";

// Wordmark left (inverts over photos), pill links right, like a quiet toolbar.
// The wordmark is its own fixed layer: a blend mode only mixes with what is
// behind its stacking context, so it can't live inside the fixed header.
export default function Header() {
  return (
    <>
      <a
        href="#top"
        className="fixed top-0 left-0 z-50 flex h-[68px] items-center px-5 text-bone mix-blend-difference md:px-8"
        aria-label="bytes.and.blueprints, back to top"
      >
        <span className="text-[19px] font-semibold tracking-[-0.03em]">
          bytes<span className="opacity-60">.and.</span>blueprints
        </span>
      </a>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex h-[68px] items-center justify-end px-5 md:px-8">
        <nav className="pointer-events-auto flex items-center gap-1.5">
          <ul className="hidden items-center gap-1.5 md:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="label block rounded-full border border-ink/10 bg-[#f7f8f5] px-4 py-2 text-ink transition-colors duration-300 hover:bg-cobalt hover:text-bone"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="label ml-2 block rounded-full bg-ink px-4 py-2 text-bone transition-colors duration-300 hover:bg-cobalt"
          >
            Start a project
          </a>
        </nav>
      </header>
    </>
  );
}
```

- **`mix-blend-difference text-bone`** on the wordmark: the text inverts against whatever is behind it, so it's dark on the bone page and light over dark photos, with no JavaScript.
- **The wordmark is a separate fixed element, outside `<header>`.** This was a real bug: inside the fixed header the blend did nothing. A fixed element makes its own "stacking context", and a blend mode only mixes with things in the same context.
- **`pointer-events-none` on the header with `pointer-events-auto` on the nav:** the empty header area doesn't block clicks on what's underneath it.
- **`hidden md:flex`:** the four links show only from 768 px up. Phones get just "Start a project".

Add `<Header />` to the top of `page.tsx` (import it from `@/components/Header`).

**Check:** the wordmark is top left, the pills are top right on desktop, and on a phone-width window only "Start a project" shows.

---

## Step 8. The hero: placed, then bouncing, then see-through (Build + motion)

This is the hardest step, so it's in three parts. Get each part working before the next.

### 8a. Add the hero CSS

Add this to the end of `globals.css`:

```css
/* Hero line reveal on load: each line rises out of its own mask. */
.line-mask {
  display: block;
  width: fit-content; /* so its box hugs the words: the see-through holes use it */
  margin-inline: auto;
  overflow: hidden;
  padding-bottom: 0.08em;
}
.line-mask > span {
  display: block;
  transform: translateY(105%);
  animation: rise 1.1s var(--ease-out-soft) forwards;
  animation-delay: calc(0.25s + var(--i, 0) * 0.09s);
}
@keyframes rise {
  to {
    transform: translateY(0);
  }
}

/* Thumbs are 65% size on phones. */
.thumb {
  --tw: calc(var(--w) * 0.65px);
  width: var(--tw);
}
@media (min-width: 768px) {
  .thumb {
    --tw: calc(var(--w) * 1px);
  }
}

/* Hero thumbs pop in, staggered; Hero.tsx then bounces them around.
   Hidden until the script has placed them, so they never flash at 0,0. */
.thumb {
  opacity: 0;
  animation: thumb-in 1s var(--ease-out-soft) forwards;
  animation-delay: calc(0.6s + var(--i, 0) * 0.06s);
  will-change: transform;
}
.hero:not([data-ready]) .thumb {
  visibility: hidden;
}

@keyframes thumb-in {
  from {
    opacity: 0;
    scale: 0.6;
  }
  to {
    opacity: 1;
    scale: 1;
  }
}
```

- **`.line-mask`:** each headline line sits in a box with `overflow: hidden`. The text starts 105% below and rises in, so it looks like it comes out of a slot. `--i` delays the second line a little.
- **`width: fit-content`:** the box hugs the words. Part 8c measures this box, so it must be exactly as wide as the text.
- **`.thumb`:** the width comes from `--w`, which each square passes in. Phones get 65% of it.
- **`.hero:not([data-ready]) .thumb`:** squares stay hidden until JavaScript has placed them, so they never flash in the top-left corner.

### 8b. Place the squares (no motion yet)

Create `src/components/Hero.tsx` with this simple version first:

```tsx
import Image from "next/image";
import { heroThumbs, img } from "@/lib/content";

const lines = ["Software designed to run,", "and keep on running."];

export default function Hero() {
  return (
    <section id="top" data-ready="1" className="hero relative h-[100svh] overflow-hidden">
      <div aria-hidden className="absolute inset-0">
        {heroThumbs.map((t, i) => (
          <div
            key={t.id}
            className={`thumb absolute ${i % 4 === 3 ? "hidden md:block" : ""}`}
            style={{ left: `${t.x}%`, top: `${t.y}%`, "--w": t.w, "--i": i } as React.CSSProperties}
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image src={img(t.id, 320)} alt="" fill sizes="220px" className="object-cover" />
            </div>
          </div>
        ))}
      </div>

      <div className="pointer-events-none relative flex h-full flex-col items-center justify-center px-6 text-center">
        <h1 className="text-[clamp(1.65rem,4.4vw,4.2rem)] font-medium leading-[1.02] tracking-[-0.035em]">
          {lines.map((l, i) => (
            <span key={l} className="line-mask">
              <span style={{ "--i": i } as React.CSSProperties}>{l}</span>
            </span>
          ))}
        </h1>
      </div>
    </section>
  );
}
```

- **`heroThumbs.map(...)`:** one square per item in the data. Change an `x` in `content.ts` and that square moves.
- **`i % 4 === 3 ? "hidden md:block"`:** every 4th square is hidden on phones, so a small screen isn't crowded.
- **`clamp(1.65rem, 4.4vw, 4.2rem)`:** the headline grows with the screen, but never smaller than 1.65rem or bigger than 4.2rem.

Replace your placeholder in `page.tsx` with `<Header />` then `<main><Hero /></main>`.

**Check 8b:** the squares pop in around the headline and the two lines rise in. Change one square's `x` in `content.ts` and watch it move.

### 8c. Make them bounce, and see-through over the words

Now replace `Hero.tsx` with the real version:

`src/components/Hero.tsx`:

```tsx
"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { heroThumbs, img } from "@/lib/content";

const lines = ["Software designed to run,", "and keep on running."];
const PAD = 10; // breathing room around the text, in px

type Box = { x: number; y: number; w: number; h: number };

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const thumbRefs = useRef<(HTMLDivElement | null)[]>([]);
  // The photo box inside each thumb: this is what gets the see-through hole.
  const photoRefs = useRef<(HTMLDivElement | null)[]>([]);
  // A faded copy of the same photo that only shows inside the holes.
  const ghostRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0, H = 0;
    let textBoxes: Box[] = [];

    // Each square: position, velocity and size. Start where content.ts puts
    // it, drift at a speed from its "s" value, in a direction from its index.
    const bodies = heroThumbs.map((t, i) => {
      const angle = i * 2.399; // golden angle: directions spread evenly
      const speed = 22 + t.s * 40; // px per second
      return { x: 0, y: 0, w: 0, h: 0, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, on: true, t };
    });

    // Sizes only change on resize, so read them here, not every frame.
    const measure = () => {
      const r = hero.getBoundingClientRect();
      W = r.width;
      H = r.height;
      textBoxes = lineRefs.current.flatMap((el) => {
        if (!el) return [];
        const b = el.getBoundingClientRect();
        return [{ x: b.left - r.left - PAD, y: b.top - r.top - PAD, w: b.width + PAD * 2, h: b.height + PAD * 2 }];
      });
      // The two line boxes overlap a little (padding). Holes that overlap
      // cancel out under the even-odd rule, so meet them halfway instead.
      for (let k = 1; k < textBoxes.length; k++) {
        const a = textBoxes[k - 1], c = textBoxes[k];
        if (a.y + a.h > c.y) {
          const mid = (a.y + a.h + c.y) / 2;
          a.h = mid - a.y;
          c.h += c.y - mid;
          c.y = mid;
        }
      }
      bodies.forEach((b, i) => {
        const el = thumbRefs.current[i];
        b.on = !!el && el.offsetParent !== null; // hidden on phones = skip
        if (!el || !b.on) return;
        b.w = el.offsetWidth;
        b.h = el.offsetHeight;
        if (!b.x && !b.y) {
          b.x = (b.t.x / 100) * (W - b.w);
          b.y = (b.t.y / 100) * (H - b.h);
        }
        b.x = Math.min(b.x, W - b.w);
        b.y = Math.min(b.y, H - b.h);
      });
    };

    // Move the squares, bounce them off the edges, and cut a see-through hole
    // in each photo exactly where it covers a line of text.
    const draw = (dt: number) => {
      bodies.forEach((b, i) => {
        if (!b.on) return;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        if (b.x < 0) { b.x = 0; b.vx = Math.abs(b.vx); }
        if (b.x > W - b.w) { b.x = W - b.w; b.vx = -Math.abs(b.vx); }
        if (b.y < 0) { b.y = 0; b.vy = Math.abs(b.vy); }
        if (b.y > H - b.h) { b.y = H - b.h; b.vy = -Math.abs(b.vy); }
        thumbRefs.current[i]!.style.transform = `translate3d(${b.x}px, ${b.y}px, 0)`;

        // Outer rectangle, then one rectangle per overlap. With the even-odd
        // fill rule, the inner rectangles become holes in the full photo.
        let path = `M0 0H${b.w}V${b.h}H0Z`;
        let holeRects = "";
        let holes = 0;
        textBoxes.forEach((tb) => {
          const x1 = Math.max(b.x, tb.x) - b.x, y1 = Math.max(b.y, tb.y) - b.y;
          const x2 = Math.min(b.x + b.w, tb.x + tb.w) - b.x, y2 = Math.min(b.y + b.h, tb.y + tb.h) - b.y;
          if (x2 > x1 && y2 > y1) {
            const rect = `M${x1} ${y1}H${x2}V${y2}H${x1}Z`;
            path += rect;
            holeRects += rect;
            holes++;
          }
        });
        const photo = photoRefs.current[i]!;
        photo.style.clipPath = holes ? `path(evenodd, "${path}")` : "";
        // The faded copy shows only inside the holes, so the overlap reads
        // as half see-through: you see the photo and the words through it.
        ghostRefs.current[i]!.style.clipPath = holes ? `path("${holeRects}")` : "inset(100%)";
      });
    };

    measure();
    draw(0);
    hero.dataset.ready = "1";

    const ro = new ResizeObserver(() => { measure(); draw(0); });
    ro.observe(hero);
    // The headline rises in on load; measure again once it has settled.
    const settle = setTimeout(measure, 1600);

    if (still) {
      return () => { ro.disconnect(); clearTimeout(settle); };
    }

    let raf = 0, last = 0, visible = true;
    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      draw(dt);
      raf = visible ? requestAnimationFrame(tick) : 0;
    };
    // Stop the loop while the hero is scrolled out of view.
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) { last = 0; raf = requestAnimationFrame(tick); }
    });
    io.observe(hero);
    raf = requestAnimationFrame(tick);

    return () => {
      io.disconnect();
      ro.disconnect();
      clearTimeout(settle);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="top" ref={heroRef} className="hero relative h-[100svh] overflow-hidden">
      <div aria-hidden className="absolute inset-0">
        {heroThumbs.map((t, i) => (
          <div
            key={t.id}
            ref={(el) => { thumbRefs.current[i] = el; }}
            className={`thumb absolute top-0 left-0 ${i % 4 === 3 ? "hidden md:block" : ""}`}
            style={{ "--w": t.w, "--i": i } as React.CSSProperties}
          >
            <div
              ref={(el) => { photoRefs.current[i] = el; }}
              className="relative aspect-[4/5] w-full overflow-hidden"
            >
              <Image src={img(t.id, 320)} alt="" fill sizes="220px" className="object-cover" loading="eager" />
            </div>
            <div
              ref={(el) => { ghostRefs.current[i] = el; }}
              className="absolute inset-0 overflow-hidden opacity-45"
              style={{ clipPath: "inset(100%)" }}
            >
              <Image src={img(t.id, 320)} alt="" fill sizes="220px" className="object-cover" loading="eager" />
            </div>
          </div>
        ))}
      </div>

      <div className="pointer-events-none relative flex h-full flex-col items-center justify-center px-6 text-center">
        <h1 className="text-[clamp(1.65rem,4.4vw,4.2rem)] font-medium leading-[1.02] tracking-[-0.035em]">
          {lines.map((l, i) => (
            <span key={l} className="line-mask" ref={(el) => { lineRefs.current[i] = el; }}>
              <span style={{ "--i": i } as React.CSSProperties}>{l}</span>
            </span>
          ))}
        </h1>
      </div>

      <div className="label absolute inset-x-0 bottom-6 flex justify-between px-5 text-ink-soft md:px-8">
        <span>Built to last</span>
        <span>Scroll to explore ↓</span>
      </div>
    </section>
  );
}
```

Read it in four blocks:

1. **Bodies (the `bodies` array).** Each square gets a position (`x`, `y`) and a velocity (`vx`, `vy`).
   - The direction comes from `i * 2.399`, the "golden angle", which spreads directions evenly so no two squares move together.
   - The speed comes from `s` in the data.
2. **`measure()`.** Reads the hero's size, each headline line's box (plus `PAD` px of breathing room) and each square's size.
   - It runs on load and on resize only. Reading sizes forces the browser to do layout, so doing it 60 times a second would make the animation stutter.
   - The two line boxes overlap slightly because of the padding, so they're trimmed to meet halfway. Part 4 explains why.
3. **`draw(dt)`.** Runs every frame. `dt` is the seconds since the last frame, so speed is the same on a 60 Hz and a 120 Hz screen.
   - **Move:** `x += vx * dt`.
   - **Bounce:** if a square passes an edge, put it back on the edge and flip the sign of its velocity.
   - **Overlap:** for each line box, the overlap rectangle is the **larger** of the two lefts and tops and the **smaller** of the two rights and bottoms. If right > left and bottom > top, they overlap.
4. **The see-through trick.**
   - **The hole:** the photo gets `clip-path: path(evenodd, "outer square + overlap rectangles")`. Under the even-odd rule, a shape drawn inside another shape becomes a hole. That's why two overlapping holes cancel out (they turn solid again), and why the line boxes are trimmed.
   - **The ghost:** a second copy of the photo, at `opacity-45`, is clipped to *only* the overlap rectangles, so it fills the hole half see-through.
   - **The result:** full photo outside the words, a faded photo over the words, and the text readable through it.
   - **The loop:** `requestAnimationFrame` calls `tick` before every screen refresh. An `IntersectionObserver` stops it when the hero scrolls out of view, which saves battery.

Add the two bottom labels if you haven't: they're the last `<div>` in the file above.

**Check 8c:**
- The squares drift and bounce off all four edges.
- Where one crosses the headline, only that part fades and the words stay readable.
- With your Mac's "Reduce motion" setting on (System Settings → Accessibility → Display), the squares stay still.

**Play with it:** change `opacity-45` to `opacity-20` and then `opacity-70`. Change `22 + t.s * 40` to make every square faster.

---

## Step 9. The scroll-opened chapters (Build + motion)

**The trick:** JavaScript writes one number, `--p`, which goes from 0 to 1 as a section scrolls in. CSS does all the maths. No animation library.

Create `src/components/useScrollVar.ts`:

`src/components/useScrollVar.ts`:

```ts
"use client";

import { useEffect, type RefObject } from "react";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

/**
 * Writes a CSS variable (--p) on the element as it scrolls into view:
 * 0 when its top sits at the bottom of the screen, 1 when its top reaches
 * the top. Written straight to the style, so React never re-renders.
 */
export function useEnterProgress(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1");
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const top = el.getBoundingClientRect().top;
      const p = smooth(clamp(1 - top / window.innerHeight));
      el.style.setProperty("--p", p.toFixed(4));
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      cancelAnimationFrame(raf);
    };
  }, [ref]);
}
```

- **`1 - top / innerHeight`:** when the section's top is at the bottom of the screen this is 0; when the top reaches the top of the screen it's 1. `clamp` keeps it between 0 and 1.
- **`smooth(t)`:** a "smoothstep" curve, so the opening starts and ends gently instead of moving at a constant speed.
- **`requestAnimationFrame` in `queue`:** scroll events fire many times per frame. This does the work at most once per frame.
- **`el.style.setProperty`:** writes straight to the element. React never re-renders on scroll, which keeps it fast.

Add the chapter CSS to the end of `globals.css`, then the reduced-motion block:

```css
/* Chapter: the photo starts as a small framed card on the bone page and
   opens to full bleed as the section scrolls in. --p goes 0 -> 1. */
.chapter-frame {
  clip-path: inset(
    calc((1 - var(--p, 0)) * 26%) calc((1 - var(--p, 0)) * 32%)
      calc((1 - var(--p, 0)) * 26%) calc((1 - var(--p, 0)) * 32%)
      round calc((1 - var(--p, 0)) * 10px)
  );
}
.chapter-photo {
  scale: calc(1.25 - var(--p, 0) * 0.25);
}
.chapter-copy {
  opacity: calc((var(--p, 0) - 0.65) * 3);
  translate: 0 calc((1 - var(--p, 0)) * 48px);
}
```

```css
@media (prefers-reduced-motion: reduce) {
  .line-mask > span,
  .thumb {
    animation: none;
    transform: none;
    opacity: 1;
  }
}
```

- **`.chapter-frame`:** `clip-path: inset(top right bottom left round radius)`. At `--p` 0 it cuts 26% off the top and bottom and 32% off the sides, so the photo looks like a small rounded card. At 1 it cuts nothing, so the photo fills the screen.
- **`.chapter-photo`:** starts zoomed to 1.25 and settles to 1 while it opens.
- **`.chapter-copy`:** stays invisible until `--p` passes 0.65, then fades up.

Create `src/components/Chapter.tsx`:

`src/components/Chapter.tsx`:

```tsx
"use client";

import Image from "next/image";
import { useRef } from "react";
import { img, type Chapter as ChapterT } from "@/lib/content";
import { useEnterProgress } from "./useScrollVar";

// One sector. The wrapper is two screens tall; the inner screen sticks while
// the photo opens from a small card to full bleed, then the copy settles in.
export default function Chapter({ c, total }: { c: ChapterT; total: number }) {
  const ref = useRef<HTMLElement>(null);
  useEnterProgress(ref);

  return (
    <section ref={ref} className="relative h-[200svh]" aria-labelledby={`ch-${c.n}`}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="chapter-frame absolute inset-0 overflow-hidden bg-ink">
          <Image
            src={img(c.photo, 2000)}
            alt={c.alt}
            fill
            sizes="100vw"
            className="chapter-photo object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/55 via-ink/15 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-transparent to-ink/45" />
        </div>

        <div className="chapter-copy absolute inset-0 flex flex-col justify-between px-5 pt-24 pb-6 text-bone md:px-8">
          <div className="label flex gap-6">
            <span>
              {c.n} / {String(total).padStart(2, "0")}
            </span>
            <span>{c.sector}</span>
          </div>

          <div className="max-w-[36rem]">
            <span className="label inline-flex items-center gap-2 rounded-full bg-cobalt px-3 py-1.5 text-bone">
              <span className="size-1.5 rounded-full bg-bone" />
              {c.tag}
            </span>
            <h2
              id={`ch-${c.n}`}
              className="mt-5 text-[clamp(1.7rem,3vw,2.9rem)] font-medium leading-[1.04] tracking-[-0.03em]"
            >
              {c.line}
            </h2>
            <a
              href="#work"
              className="label mt-7 inline-flex items-center gap-3 rounded-full bg-bone py-1.5 pr-4 pl-1.5 text-ink transition-colors duration-300 hover:bg-cobalt hover:text-bone"
            >
              <span className="grid size-7 place-items-center rounded-full bg-ink text-bone">↗</span>
              {c.cta}
            </a>
          </div>

          <div className="flex items-end justify-between">
            <span className="label opacity-80">Scroll to explore ↓</span>
            <a
              href="#work"
              className="hidden w-60 items-stretch gap-3 rounded-md bg-bone p-2 text-ink transition-transform duration-500 ease-out-soft hover:-translate-y-1 md:flex"
            >
              <div className="flex flex-1 flex-col justify-between py-1 pl-1">
                <span className="text-[15px] font-medium leading-tight">{c.file.title}</span>
                <span className="label text-ink-soft">Read the plan ↗</span>
              </div>
              <div className="relative size-20 overflow-hidden rounded-sm bg-cobalt">
                <Image
                  src={img(c.file.thumb, 200)}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-cover mix-blend-luminosity opacity-80"
                />
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- **`h-[200svh]` outside, `sticky top-0 h-[100svh]` inside:** the section is two screens tall, but its inner screen sticks in place. The extra screen of scrolling is what drives the opening.
- **The two gradient `div`s:** dark scrims so white text is readable on any photo.
- **`String(total).padStart(2, "0")`:** turns `5` into `05`, for "01 / 05".

In `page.tsx`, import `chapters` from `@/lib/content` and add this after `<Hero />`:

```tsx
{chapters.map((c) => (
  <Chapter key={c.n} c={c} total={chapters.length} />
))}
```

**Check:**
- Scroll slowly. Each photo starts as a small rounded card and opens to fill the screen.
- Then its words fade up.
- Scrolling back up closes it again.

---

## Step 10. The lower half and smooth scroll (Build)

**Why:** after the big moments, the page gets calmer: plain grids, small hovers. This contrast is part of the floema feeling.

Create each file. They use only things you've already learned (data from `content.ts`, `.label`, tokens, `next/image`).

**`src/components/Studio.tsx`.** The intro line has three cobalt words, followed by notes and builds in a 12-column grid.

`src/components/Studio.tsx`:

```tsx
import Image from "next/image";
import { builds, img, notes } from "@/lib/content";

// Studio intro, then the latest notes and builds side by side.
export default function Studio() {
  return (
    <section id="studio" className="px-5 pt-36 pb-28 md:px-8">
      <div className="grid gap-10 md:grid-cols-12">
        <p className="label text-ink-soft md:col-span-3">bytes.and.blueprints · Est. 2026</p>
        <p className="text-[clamp(1.6rem,2.7vw,2.6rem)] font-medium leading-[1.1] tracking-[-0.03em] md:col-span-8">
          We draw the blueprint before the first byte. Every build starts with a real problem,
          <span className="text-cobalt"> missed orders, slow bookings, hours lost,</span> and ends when the
          software runs without us.
        </p>
      </div>

      <div id="journal" className="mt-32 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <h3 className="label mb-6 text-ink-soft">Latest notes ↓</h3>
          <ul className="grid gap-8">
            {notes.map((n) => (
              <li key={n.title}>
                <a href="#journal" className="group flex gap-5">
                  <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-sm">
                    <Image
                      src={img(n.photo, 300)}
                      alt=""
                      fill
                      sizes="112px"
                      className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col justify-between py-1">
                    <span className="label text-cobalt">{n.tag}</span>
                    <span className="text-xl font-medium leading-tight tracking-[-0.02em] group-hover:underline">
                      {n.title}
                    </span>
                    <span className="label text-ink-soft">{n.date}</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div id="work" className="md:col-span-7">
          <h3 className="label mb-6 text-ink-soft">Recent builds ↓</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {builds.map((b) => (
              <article key={b.name} className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-bone-2">
                  <Image
                    src={img(b.photo, 900)}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 30vw, 90vw"
                    className="object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-[1.04]"
                  />
                  <span className="label absolute top-3 left-3 rounded-full bg-bone px-3 py-1.5">{b.sector}</span>
                  <span className="label absolute right-3 bottom-3 rounded-full bg-ink px-3 py-1.5 text-bone opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    Explore
                  </span>
                </div>
                <h4 className="mt-4 text-lg font-medium tracking-[-0.02em]">{b.name}</h4>
                <dl className="mt-3 grid gap-2 border-t border-ink/15 pt-3">
                  {b.specs.map((s) => (
                    <div key={s.k} className="flex items-center justify-between">
                      <dt className="label text-ink-soft">{s.k}</dt>
                      <dd className="flex gap-1">
                        {s.v.map((v) => (
                          <span key={v} className="label rounded-full border border-ink/20 px-2 py-0.5">
                            {v}
                          </span>
                        ))}
                        {s.more ? <span className="label px-1 text-ink-soft">+{s.more}</span> : null}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
```

**`src/components/SectorIndex.tsx`.** On hover, a photo slides open by animating `width` from `0` to `1.4em`. Using `em` means it scales with the big text.

`src/components/SectorIndex.tsx`:

```tsx
import Image from "next/image";
import { chapters, img } from "@/lib/content";

// The sectors as one big typographic list. Hovering a row slides a photo
// open beside the name.
export default function SectorIndex() {
  return (
    <section className="border-t border-ink/15 px-5 py-28 md:px-8">
      <h3 className="label mb-10 text-center text-ink-soft">The sectors</h3>
      <ul className="mx-auto flex max-w-5xl flex-col">
        {chapters.map((c) => (
          <li key={c.n} className="border-b border-ink/15 last:border-0">
            <a
              href="#work"
              className="group flex items-center justify-center gap-4 py-5 text-[clamp(2rem,5.5vw,4.6rem)] font-medium leading-none tracking-[-0.04em] transition-colors duration-300 hover:text-cobalt"
            >
              <span className="label w-10 self-start pt-2 text-ink-soft">{c.n}</span>
              <span>{c.tag}</span>
              <span className="relative h-[0.85em] w-0 overflow-hidden rounded-sm transition-[width] duration-700 ease-out-soft group-hover:w-[1.4em] group-focus-visible:w-[1.4em]">
                <Image src={img(c.photo, 300)} alt="" fill sizes="120px" className="object-cover" />
              </span>
              <span className="label self-start pt-2 text-ink-soft group-hover:text-cobalt">
                {c.n === "01" ? "In build" : "Next up"}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
```

**`src/components/Quote.tsx`.** A placeholder quote, then a full-width photo.

`src/components/Quote.tsx`:

```tsx
import Image from "next/image";
import { img } from "@/lib/content";

export default function Quote() {
  return (
    <section className="relative">
      <div className="grid gap-10 px-5 py-28 md:grid-cols-12 md:px-8">
        <div className="md:col-span-4">
          <p className="label text-ink-soft">Founder</p>
          <p className="mt-1 text-lg font-medium">bytes.and.blueprints</p>
          <p className="mt-8 max-w-xs text-ink-soft">
            A one-person studio building software for small businesses, startups and the people who run them.
            Cloud, AI and interface design under one roof.
          </p>
        </div>
        <blockquote className="text-[clamp(1.8rem,3.4vw,3.2rem)] font-medium leading-[1.06] tracking-[-0.035em] md:col-span-8">
          “If it doesn’t work on a cheap phone with one bar of signal, it isn’t finished.”
          <a href="#process" className="label mt-8 block w-fit border-b border-ink pb-1 tracking-[0.08em] hover:text-cobalt hover:border-cobalt">
            How we build
          </a>
        </blockquote>
      </div>
      <div className="relative h-[80svh] overflow-hidden">
        <Image src={img("1504384308090-c894fdcc538d", 2000)} alt="An open-plan office at work" fill sizes="100vw" className="object-cover" />
        <span className="label absolute bottom-6 left-5 text-bone md:left-8">Field note · where the software gets used</span>
      </div>
    </section>
  );
}
```

**`src/components/Process.tsx`.** Three steps with staggered photo shapes, so they read as a sequence, not a card grid. Grey until hovered.

`src/components/Process.tsx`:

```tsx
import Image from "next/image";
import { img, process } from "@/lib/content";

// Three steps, staggered heights so it reads as a sequence, not a card grid.
export default function Process() {
  return (
    <section id="process" className="px-5 py-28 md:px-8">
      <div className="grid items-end gap-6 md:grid-cols-3">
        {process.map((p, i) => (
          <article key={p.step} className="group">
            <div
              className="relative overflow-hidden rounded-sm"
              style={{ aspectRatio: ["4 / 3", "4 / 5", "1 / 1"][i] }}
            >
              <Image
                src={img(p.photo, 1000)}
                alt=""
                fill
                sizes="(min-width: 768px) 33vw, 90vw"
                className="object-cover grayscale transition-[filter,scale] duration-700 ease-out-soft group-hover:scale-[1.03] group-hover:grayscale-0"
              />
              <span className="label absolute top-3 left-3 rounded-full bg-bone px-3 py-1.5">0{i + 1}</span>
            </div>
            <div className="mt-4 grid grid-cols-[7.5rem_1fr] gap-4">
              <h3 className="text-lg font-medium tracking-[-0.02em]">{p.step}</h3>
              <p className="text-ink-soft">{p.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
```

**`src/components/Newsletter.tsx`.** Front end only for now. Making it save is your piece (see `LESSON.md`).

`src/components/Newsletter.tsx`:

```tsx
"use client";

import { useState } from "react";

// Front-end only for now: nothing is sent anywhere yet.
export default function Newsletter() {
  const [done, setDone] = useState(false);
  return (
    <section id="contact" className="grid gap-12 px-5 pt-20 pb-32 md:grid-cols-12 md:px-8">
      <h2 className="text-[clamp(2.6rem,6vw,5.6rem)] font-medium leading-[0.98] tracking-[-0.045em] md:col-span-8">
        Designed to run,
        <br />
        built to last.
      </h2>
      <form
        className="self-end md:col-span-4"
        onSubmit={(e) => {
          e.preventDefault();
          setDone(true);
        }}
      >
        <label htmlFor="email" className="label text-ink-soft">
          Join the build log
        </label>
        {done ? (
          <p className="mt-4 text-lg font-medium text-cobalt">You’re on the list. First note soon.</p>
        ) : (
          <>
            <div className="mt-3 flex rounded-full border border-ink/25 bg-bone p-1 focus-within:border-cobalt">
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                placeholder="Your email"
                className="min-w-0 flex-1 bg-transparent px-4 outline-none placeholder:text-ink-soft"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="grid size-10 place-items-center rounded-full bg-ink text-bone transition-colors hover:bg-cobalt"
              >
                →
              </button>
            </div>
            <label className="mt-3 flex items-start gap-2 text-[13px] text-ink-soft">
              <input type="checkbox" required className="mt-0.5 accent-cobalt" />
              I agree to the privacy policy.
            </label>
          </>
        )}
      </form>
    </section>
  );
}
```

**`src/components/Footer.tsx`.** Cobalt, with a blueprint grid made of two CSS gradients, a giant "b." and hand-drawn SVG lines.

`src/components/Footer.tsx`:

```tsx
import { nav } from "@/lib/content";

// Cobalt footer with a giant "b." mark and line drawings of what we build,
// drawn like a blueprint sheet. Contact lines are placeholders.
export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-cobalt text-bone">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="relative grid gap-12 px-5 pt-20 pb-10 md:grid-cols-12 md:px-8">
        <div className="md:col-span-6">
          <span
            aria-hidden
            className="block text-[clamp(14rem,34vw,32rem)] leading-[0.75] font-semibold tracking-[-0.08em]"
          >
            b.
          </span>
        </div>

        <div className="grid content-start gap-10 sm:grid-cols-2 md:col-span-6">
          <div>
            <p className="label opacity-70">Studio</p>
            <p className="mt-2">Remote · Canada / Nigeria</p>
            <p className="mt-1">Working across time zones</p>
          </div>
          <div>
            <p className="label opacity-70">Contact</p>
            <a href="#contact" className="mt-2 block hover:underline">Start a project</a>
            <a href="#contact" className="mt-1 block hover:underline">Instagram</a>
          </div>
          <ul className="grid gap-1 text-2xl font-medium tracking-[-0.02em]">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="hover:underline">{n.label}</a>
              </li>
            ))}
          </ul>
          <Drawings />
        </div>
      </div>
      <div className="label relative flex flex-wrap justify-between gap-4 border-t border-bone/25 px-5 py-5 opacity-80 md:px-8">
        <span>© 2026 bytes.and.blueprints</span>
        <span>Privacy · Terms</span>
        <span>Drawn, built and run in-house</span>
      </div>
    </footer>
  );
}

// Thin-stroke drawings: a phone with a route, a server, a cold-room unit.
function Drawings() {
  return (
    <svg viewBox="0 0 260 110" fill="none" stroke="currentColor" strokeWidth="1" className="w-full max-w-xs self-end" aria-hidden>
      <rect x="6" y="10" width="44" height="90" rx="6" />
      <path d="M16 80 C 22 60, 36 66, 30 44 S 40 24, 42 22" strokeDasharray="3 3" />
      <circle cx="42" cy="22" r="3" />
      <rect x="80" y="18" width="70" height="82" rx="2" />
      {[30, 48, 66, 84].map((y) => (
        <g key={y}>
          <line x1="88" y1={y} x2="130" y2={y} />
          <circle cx="140" cy={y} r="2" />
        </g>
      ))}
      <rect x="178" y="30" width="72" height="70" rx="2" />
      <line x1="214" y1="30" x2="214" y2="100" />
      <rect x="222" y="40" width="20" height="12" />
      <path d="M190 62 l6 6 m0 -6 l-6 6 M199 65 h6" />
      <line x1="0" y1="104" x2="260" y2="104" />
    </svg>
  );
}
```

Now make `page.tsx` the final version:

`src/app/page.tsx`:

```tsx
import Chapter from "@/components/Chapter";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Newsletter from "@/components/Newsletter";
import Process from "@/components/Process";
import Quote from "@/components/Quote";
import SectorIndex from "@/components/SectorIndex";
import Studio from "@/components/Studio";
import { chapters } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        {chapters.map((c) => (
          <Chapter key={c.n} c={c} total={chapters.length} />
        ))}
        <Studio />
        <SectorIndex />
        <Quote />
        <Process />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
```

**Check:**
- The whole page scrolls with a weighted, smooth feel.
- The sector rows reveal a photo on hover.
- The process photos turn colour on hover.
- The footer is cobalt with a faint grid.

---

## Step 11. Test, then hand over (QA + launch)

**On your phone:** on the same wifi, open the **Network** address that `npm run dev` printed (like `http://192.168.1.50:3000`). If it doesn't load, your Mac may ask to allow incoming connections for "node". Click Allow.

**The checks a client would never do, but you must:**

```bash
npx tsc --noEmit
```
TypeScript checks every file for type errors. It only reads and reports; it changes nothing.

```bash
npm run lint
```
ESLint checks for common React mistakes. It also only reads and reports.

```bash
npm run build
```
Builds the production version, like Vercel will. If this passes, the site will deploy. It writes only into the `.next` folder, which is rebuilt every time.

**Then:**
1. Compare your page with the finished one at `~/Projects/bb-sites/blueprint-studio`. Write down every difference you notice.
2. Commit your work yourself (`git add` then `git commit`).
3. When the content is real (your quote, contact lines and photos), deploy: push to GitHub, import the repo at vercel.com, and add your domain.

**Check:** all three commands pass, and the site works on your real phone.

---

## After you finish
- **Do it again from memory:** do the rebuild missions in `LESSON.md` with no tutorial open. That's when you can say "I built it" and mean it.
- **Your piece:** make the newsletter save to Postgres (`LESSON.md`, section 3).
- **For a real client:** follow `~/Desktop/Website Building/CLIENT-SITE-PLAYBOOK.md` stage by stage, using this site as your example.
