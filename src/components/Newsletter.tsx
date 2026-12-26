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
