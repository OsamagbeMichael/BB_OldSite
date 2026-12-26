import { nav } from "@/lib/content";

// Cobalt footer with a giant "b." mark and line drawings of what we build,
// drawn like a blueprint sheet. Contact lines are placeholders.
export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-cobalt text-bone">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="relative grid gap-12 px-5 pt-20 pb-10 md:grid-cols-12 md:px-8">
        <div className="md:col-span-6">
          <span
            aria-hidden
            className="block text-[clamp(14rem,34vw,32rem)] leading-[0.75] font-semibold tracking-[-0.08em]"
          >
            b.
          </span>
        </div>

        <div className="grid content-start gap-10 sm:grid-cols-2 md:col-span-6">
          <div>
            <p className="label opacity-70">Studio</p>
            <p className="mt-2">Remote · Canada / Nigeria</p>
            <p className="mt-1">Working across time zones</p>
          </div>
          <div>
            <p className="label opacity-70">Contact</p>
            <a href="#contact" className="mt-2 block hover:underline">Start a project</a>
            <a href="#contact" className="mt-1 block hover:underline">Instagram</a>
          </div>
          <ul className="grid gap-1 text-2xl font-medium tracking-[-0.02em]">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="hover:underline">{n.label}</a>
              </li>
            ))}
          </ul>
          <Drawings />
        </div>
      </div>
      <div className="label relative flex flex-wrap justify-between gap-4 border-t border-bone/25 px-5 py-5 opacity-80 md:px-8">
        <span>© 2026 bytes.and.blueprints</span>
        <span>Privacy · Terms</span>
        <span>Drawn, built and run in-house</span>
      </div>
    </footer>
  );
}

// Thin-stroke drawings: a phone with a route, a server, a cold-room unit.
function Drawings() {
  return (
    <svg viewBox="0 0 260 110" fill="none" stroke="currentColor" strokeWidth="1" className="w-full max-w-xs self-end" aria-hidden>
      <rect x="6" y="10" width="44" height="90" rx="6" />
      <path d="M16 80 C 22 60, 36 66, 30 44 S 40 24, 42 22" strokeDasharray="3 3" />
      <circle cx="42" cy="22" r="3" />
      <rect x="80" y="18" width="70" height="82" rx="2" />
      {[30, 48, 66, 84].map((y) => (
        <g key={y}>
          <line x1="88" y1={y} x2="130" y2={y} />
          <circle cx="140" cy={y} r="2" />
        </g>
      ))}
      <rect x="178" y="30" width="72" height="70" rx="2" />
      <line x1="214" y1="30" x2="214" y2="100" />
      <rect x="222" y="40" width="20" height="12" />
      <path d="M190 62 l6 6 m0 -6 l-6 6 M199 65 h6" />
      <line x1="0" y1="104" x2="260" y2="104" />
    </svg>
  );
}
