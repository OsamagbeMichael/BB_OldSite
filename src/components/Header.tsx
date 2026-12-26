import { nav } from "@/lib/content";
import NavPills from "./NavPills";

// Wordmark left (inverts over photos), pill links right, like a quiet toolbar.
// The wordmark is its own fixed layer: a blend mode only mixes with what is
// behind its stacking context, so it can't live inside the fixed header.
export default function Header() {
  return (
    <>
      <a
        href="#top"
        className="fixed top-0 left-0 z-50 flex h-[68px] items-center px-5 text-bone mix-blend-difference md:px-8"
        aria-label="bytes.and.blueprints, back to top"
      >
        <span className="text-[19px] font-semibold tracking-[-0.03em]">
          bytes<span className="opacity-60">.and.</span>blueprints
        </span>
      </a>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex h-[68px] items-center justify-end px-5 md:px-8">
        <nav className="pointer-events-auto flex items-center gap-1.5">
          <NavPills items={nav} />
          <a
            href="#contact"
            className="label ml-2 block rounded-full bg-ink px-4 py-2 text-bone transition-colors duration-300 hover:bg-cobalt"
          >
            Start a project
          </a>
        </nav>
      </header>
    </>
  );
}
