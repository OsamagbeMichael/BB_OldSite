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
