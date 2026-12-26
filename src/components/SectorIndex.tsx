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
