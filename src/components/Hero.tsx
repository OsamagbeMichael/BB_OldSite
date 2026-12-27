import Image from "next/image";
import { heroThumbs, img } from "@/lib/content";

const lines = ["Software designed to run,", "and keep on running."];

// Two film reels of photos, one above the headline and one below. They lie
// almost flat and turn in opposite directions. On load the photos arrive as two
// trains from far away and wrap into the rings. All the movement is CSS (see
// ".reel" in globals.css), so the page sends no script for it.
// --n there must match the number of photos.
const above = heroThumbs;
const below = [...heroThumbs].reverse();

function Reel({ photos, side }: { photos: typeof heroThumbs; side: "above" | "below" }) {
  return (
    <div className={`reel reel-${side}`}>
      <div className="reel-turn">
        {photos.map((t, i) => (
          <div key={t.id} className="reel-frame" style={{ "--i": i } as React.CSSProperties}>
            <Image src={img(t.id, 600)} alt="" fill sizes="(min-width: 768px) 14vw, 32vw" className="object-cover" loading="eager" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="hero relative h-[100svh] overflow-hidden">
      <div aria-hidden className="reels">
        <Reel photos={above} side="above" />
        <Reel photos={below} side="below" />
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

      <div className="label absolute inset-x-0 bottom-6 flex justify-between px-5 text-ink-soft md:px-8">
        <span>Built to last</span>
        <span>Scroll to explore ↓</span>
      </div>
    </section>
  );
}
