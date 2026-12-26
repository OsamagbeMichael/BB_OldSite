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
