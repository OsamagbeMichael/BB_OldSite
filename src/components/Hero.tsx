"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { heroThumbs, img } from "@/lib/content";

const lines = ["Software designed to run,", "and keep on running."];
const PAD = 10; // breathing room around the text, in px

// The fly-through. Every photo has a progress u that runs 0 -> 1 on a loop:
// 0 = far away at the vanishing point, 1 = rushing past your face.
const CYCLE = 13; // seconds for one photo to make the whole trip
const S_MIN = 0.12; // size multiplier at the vanishing point (a dot)
const S_MAX = 8; // size multiplier as it flies past the screen
const SWIRL = 0.55; // how much the path curls as the photo grows (radians)
const SPIN = 0.05; // the whole vortex turns slowly (radians per second)
const STEER = 0.14; // how far the vanishing point follows your cursor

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
    let time = 0; // seconds since the loop started
    let sx = 0, sy = 0; // vanishing point offset, eased
    let tx = 0, ty = 0; // where the cursor wants it

    // One body per photo. phase staggers the photos along the trip, a0 is the
    // direction it flies in (golden angle: evenly spread), r is how far from
    // the centre its path sits at normal size.
    const N = heroThumbs.length;
    const bodies = heroThumbs.map((_, i) => ({
      w: 0,
      h: 0,
      on: true,
      phase: i / N,
      a0: i * 2.399,
      r: 110 + ((i * 7) % 11) * 19,
    }));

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
        b.w = el.offsetWidth; // layout size, before the scale() below
        b.h = el.offsetHeight;
      });
    };

    // Place every photo for this moment, then cut a see-through hole in each
    // photo exactly where it covers a line of text.
    const draw = (dt: number) => {
      // Ease the vanishing point toward the cursor so you can steer the vortex.
      const k = Math.min(1, dt * 3);
      sx += (tx - sx) * k;
      sy += (ty - sy) * k;
      const cx = W / 2 + sx, cy = H / 2 + sy;

      bodies.forEach((b, i) => {
        if (!b.on) return;
        const u = (b.phase + time / CYCLE) % 1;
        // Growth is exponential, so it feels like a steady rush toward you.
        const s = S_MIN * Math.pow(S_MAX / S_MIN, u);
        // Logarithmic spiral: the angle drifts as the photo grows, so the
        // paths curl outward instead of running in straight lines.
        const a = b.a0 + time * SPIN + SWIRL * Math.log(s / S_MIN);
        const w = b.w * s, h = b.h * s; // size on screen
        const x = cx + Math.cos(a) * b.r * s - w / 2; // top-left corner
        const y = cy + Math.sin(a) * b.r * s - h / 2;

        const el = thumbRefs.current[i]!;
        el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${s})`;
        el.style.opacity = String(Math.max(0, Math.min(1, u / 0.1, (1 - u) / 0.06)));
        el.style.zIndex = String(Math.round(u * 100)); // nearer photos on top

        // Outer rectangle, then one rectangle per overlap. With the even-odd
        // fill rule, the inner rectangles become holes in the full photo.
        // The path lives in the photo's own (unscaled) coordinates, so every
        // on-screen number is divided by s.
        let path = `M0 0H${b.w}V${b.h}H0Z`;
        let holeRects = "";
        let holes = 0;
        textBoxes.forEach((tb) => {
          const x1 = Math.max(x, tb.x) - x, y1 = Math.max(y, tb.y) - y;
          const x2 = Math.min(x + w, tb.x + tb.w) - x, y2 = Math.min(y + h, tb.y + tb.h) - y;
          if (x2 > x1 && y2 > y1) {
            const rect = `M${x1 / s} ${y1 / s}H${x2 / s}V${y2 / s}H${x1 / s}Z`;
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

    // The cursor moves the vanishing point a little, toward where it points.
    const onMove = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * W * STEER;
      ty = ((e.clientY - r.top) / r.height - 0.5) * H * STEER;
    };
    hero.addEventListener("pointermove", onMove);

    let raf = 0, last = 0, visible = true;
    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      time += dt;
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
      hero.removeEventListener("pointermove", onMove);
      io.disconnect();
      ro.disconnect();
      clearTimeout(settle);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="top" ref={heroRef} className="hero relative h-[100svh] overflow-hidden">
      <div aria-hidden className="absolute inset-0 isolate">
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
              <Image src={img(t.id, 900)} alt="" fill sizes="(min-width: 768px) 40vw, 60vw" className="object-cover" loading="eager" />
            </div>
            <div
              ref={(el) => { ghostRefs.current[i] = el; }}
              className="absolute inset-0 overflow-hidden opacity-45"
              style={{ clipPath: "inset(100%)" }}
            >
              <Image src={img(t.id, 900)} alt="" fill sizes="(min-width: 768px) 40vw, 60vw" className="object-cover" loading="eager" />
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
