"use client";

import { useRef } from "react";

type Item = { label: string; href: string };

// Solid versions of the old pill look: ink at 10% over bone is #d3d6d3.
const EDGE = "#d3d6d3";
const FILL = "#f7f8f5";
// Move from one pill to another within this many ms and a bridge forms.
const WINDOW = 500;

// The pills stay separate at rest. When the cursor (or Tab) moves from one
// pill to another, a liquid neck grows between them and pinches off again.
// Two goo layers sit behind the real links: one draws the 1px outline, the
// one above it draws the fill, so the neck gets an outline too.
export default function NavPills({ items }: { items: Item[] }) {
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  const edgeHost = useRef<HTMLDivElement>(null);
  const fillHost = useRef<HTMLDivElement>(null);
  const last = useRef<{ i: number; t: number } | null>(null);

  const bridge = (from: number, to: number) => {
    const a = links.current[from], b = links.current[to];
    if (!a || !b || !edgeHost.current || !fillHost.current) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // From the middle of one pill to the middle of the other. The pills
    // cover the ends, so only the stretch across the gap shows.
    const ax = a.offsetLeft + a.offsetWidth / 2;
    const bx = b.offsetLeft + b.offsetWidth / 2;
    // The bridge is as tall as the pills, so for a moment they read as one
    // long pill. The fill layer is 1px smaller each side to keep the outline.
    const H = a.offsetHeight;

    ([[edgeHost.current, 0, EDGE], [fillHost.current, 1, FILL]] as const).forEach(([host, shrink, color]) => {
      const d = document.createElement("div");
      d.style.cssText =
        `position:absolute;left:${Math.min(ax, bx)}px;width:${Math.abs(bx - ax)}px;` +
        `top:${a.offsetTop + shrink}px;height:${H - shrink * 2}px;border-radius:999px;background:${color}`;
      host.appendChild(d);
      // Fills in fast, stays joined for a beat, then thins out and snaps off.
      const anim = d.animate(
        [
          { transform: "scaleY(0.2)" },
          { transform: "scaleY(1)", offset: 0.22 },
          { transform: "scaleY(1)", offset: 0.55 },
          { transform: "scaleY(0)" },
        ],
        { duration: 1000, easing: "ease-in-out" },
      );
      anim.onfinish = () => d.remove();
    });
  };

  const enter = (i: number, e: { pointerType?: string }) => {
    if (e.pointerType === "touch") return;
    const now = performance.now();
    const l = last.current;
    if (l && l.i !== i && now - l.t < WINDOW) bridge(l.i, i);
    last.current = { i, t: now };
  };
  const leave = (i: number) => {
    last.current = { i, t: performance.now() };
  };

  return (
    <div className="relative hidden md:block">
      <svg aria-hidden width="0" height="0" className="absolute">
        <defs>
          {/* Blur, then snap the alpha to solid or clear: shapes that touch melt together. */}
          <filter id="nav-goo" x="-20%" y="-80%" width="140%" height="260%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3.5" />
            <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 30 -15" />
          </filter>
        </defs>
      </svg>

      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ filter: "url(#nav-goo)" }}>
        <Shapes items={items} color={EDGE} />
        <div ref={edgeHost} className="absolute inset-0" />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ filter: "url(#nav-goo)" }}>
        <Shapes items={items} color={FILL} inset />
        <div ref={fillHost} className="absolute inset-0" />
      </div>

      <ul className="relative flex items-center gap-1.5">
        {items.map((item, i) => (
          <li key={item.href}>
            <a
              ref={(el) => { links.current[i] = el; }}
              href={item.href}
              onPointerEnter={(e) => enter(i, e)}
              onPointerLeave={() => leave(i)}
              onFocus={() => enter(i, {})}
              onBlur={() => leave(i)}
              className="label block rounded-full border border-transparent px-4 py-2 text-ink transition-colors duration-300 hover:bg-cobalt hover:text-bone"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Invisible copies of the pills (same size, text hidden) that only paint a
// colour. `inset` keeps the colour 1px inside, so the layer below shows as an outline.
function Shapes({ items, color, inset }: { items: Item[]; color: string; inset?: boolean }) {
  return (
    <ul className="flex items-center gap-1.5">
      {items.map((item) => (
        <li key={item.href}>
          <span
            className="label block rounded-full border border-transparent px-4 py-2 text-transparent"
            style={{ background: color, backgroundClip: inset ? "padding-box" : "border-box" }}
          >
            {item.label}
          </span>
        </li>
      ))}
    </ul>
  );
}
