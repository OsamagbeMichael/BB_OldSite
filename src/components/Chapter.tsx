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
