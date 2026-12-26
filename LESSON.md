# blueprint-studio: the lesson

The bytes.and.blueprints studio site. Built from the *feeling* of floema.com (quiet editorial page, scattered photos around one line, full-screen photo chapters, pill nav, one small accent, giant mark in the footer), in our own colours, words and code.

Run it: `npm run dev` (or the `blueprint-studio` preview, port 3020).

**Want to build it yourself, step by step?** Follow `TUTORIAL.md` (11 steps, each with the code, the why and a check).

## 1. Design: why it looks like this
- **Three colours.** Bone `#eceeea` page, ink `#0f1724` type, cobalt `#2340d9` accent. Cobalt only shows up on the sector tag, three words in the studio line, hovers, and the footer. Cobalt on bone is about 6.8:1 contrast.
- **Two typefaces.** General Sans (Fontshare, free for commercial use) for everything you read; IBM Plex Mono for the small uppercase labels. The mono labels are the "blueprint" voice.
- **One idea per screen.** The hero has one line. Each chapter has one sentence. That's where the calm comes from: not the colours, the restraint.
- **Honest content.** No client logos, no fake numbers. The sector list says "In build" / "Next up" instead of made-up counts. The quote and contact lines are placeholders for you to rewrite.

## 2. The code, file by file
| File | What it does |
|---|---|
| `src/lib/content.ts` | Every word and photo id. Change content here, never in components. `img(id, w)` builds the Unsplash URL. |
| `src/app/globals.css` | Colour tokens (`@theme`), the `.label` style, and the three motion recipes: line reveal, thumb drift, chapter frame. |
| `src/components/SmoothScroll.tsx` | Lenis smooth scrolling; skipped if the visitor asks for reduced motion. |
| `src/components/Hero.tsx` | Bounces the squares around the hero (position + velocity, flip the velocity at an edge). Where a square crosses a line of the headline, it cuts a hole in the photo with `clip-path: path(evenodd, ...)` and fills it with a 45%-opacity copy of the same photo, so that part is half see-through and the words stay readable. Works the same on phones: no mouse needed. |
| `src/components/useScrollVar.ts` | `useEnterProgress`: writes `--p` 0→1 as a section's top moves from the bottom of the screen to the top. Straight to `style`, so React never re-renders on scroll. |
| `src/components/Chapter.tsx` | A 200svh section with a sticky 100svh inside. `--p` drives `clip-path: inset(...)`: the photo opens from a small card to full bleed, then the copy fades up. |
| `Studio`, `SectorIndex`, `Quote`, `Process`, `Newsletter`, `Footer` | The quieter lower half. `SectorIndex` slides a photo open on hover by animating `width` from 0. |

**The one trick worth learning:** JavaScript writes a single number (`--p`), CSS does all the maths (`calc((1 - var(--p)) * 26%)`). The browser composites it; no animation library needed.

**The see-through trick:** a clip-path path draws the square's outline, then a rectangle for each overlap. With the `evenodd` fill rule, a shape drawn inside another becomes a hole. Catch: two holes that overlap cancel each other and turn solid again, so the two line boxes are trimmed to meet halfway. Change how see-through it is with the `opacity-45` class on the faded copy in `Hero.tsx`.

**A bug we hit:** `mix-blend-mode: difference` on the wordmark did nothing while it sat inside the fixed header. A fixed element makes its own stacking context, so the blend could only see the header's empty background. Fix: the wordmark is its own fixed layer (`Header.tsx`).

## 3. Your piece (write it yourself)
The newsletter form only shows "You're on the list". Make it real:
1. Add a Postgres table `subscribers (id, email unique, created_at)`.
2. Write a Server Action in `src/app/actions.ts` that validates the email and inserts it.
3. Call it from `Newsletter.tsx`, show an error if the email already exists.

## 4. Rebuild missions (no AI open)
1. Build the chapter frame from an empty file: a sticky section, one CSS variable, one `clip-path`.
2. Add a sixth chapter (Manufacturing) by only editing `content.ts`.
3. Swap cobalt for another accent by changing one line, and check the contrast at webaim.org/resources/contrastchecker.
4. Make the hero squares bounce off *each other* too, not just the edges.
