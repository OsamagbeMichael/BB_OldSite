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
