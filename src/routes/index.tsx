import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import hero from "@/assets/hero-rig.jpg";
import bit from "@/assets/drill-bit.jpg";
import offshore from "@/assets/proj-offshore.jpg";
import geo from "@/assets/proj-geo.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VorTech Drilling Group — We Go Where Others Stop" },
      { name: "description", content: "Precision deep-drilling for oil & gas, mining exploration, geothermal and infrastructure — engineered for the most demanding ground on Earth." },
      { property: "og:title", content: "VorTech Drilling Group" },
      { property: "og:description", content: "Precision deep-drilling solutions for energy, mining, and infrastructure." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = ["Capabilities", "Projects", "Safety", "About", "Careers", "Contact"];
const WORDS = ["DEEPER", "FURTHER", "HARDER"];

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.15 },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold tracking-tight">
      <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden>
        <path d="M16 30 6 12l4-8h12l4 8z" className="fill-primary" />
        <path d="M16 30 11 12h10z" className="fill-background" opacity=".35" />
      </svg>
      VORTECH
    </a>
  );
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [v, setV] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / 1600);
        setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{v.toLocaleString()}{suffix}</span>;
}

function Index() {
  useReveal();
  const [scrolled, setScrolled] = useState(false);
  const [wi, setWi] = useState(0);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", f, { passive: true });
    const id = setInterval(() => setWi((i) => (i + 1) % WORDS.length), 2400);
    return () => { window.removeEventListener("scroll", f); clearInterval(id); };
  }, []);

  return (
    <div id="top" className="grain relative overflow-x-hidden">
      {/* NAV */}
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "glass py-3" : "py-6"}`}>
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6" aria-label="Main">
          <Logo />
          <ul className="hidden gap-8 text-sm text-muted-foreground md:flex">
            {NAV.map((n) => (
              <li key={n}><a href={`#${n.toLowerCase()}`} className="transition-colors hover:text-primary focus-visible:text-primary">{n}</a></li>
            ))}
          </ul>
          <a href="#contact" className="hidden rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition hover:shadow-glow md:inline-block">Request a Quote</a>
          <button className="md:hidden text-sm" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        </nav>
        {open && (
          <ul className="glass mx-6 mt-3 rounded-xl p-4 md:hidden">
            {NAV.map((n) => <li key={n}><a onClick={() => setOpen(false)} href={`#${n.toLowerCase()}`} className="block py-2">{n}</a></li>)}
          </ul>
        )}
      </header>

      {/* HERO */}
      <section className="relative flex min-h-screen items-end pb-24">
        <img src={hero} alt="Drilling rig glowing at dusk with embers in the air" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 bg-hero-fade" />
        <div className="relative mx-auto w-full max-w-7xl px-6">
          <p className="mb-6 text-xs uppercase tracking-[0.4em] text-primary">Deep-drilling specialists · Est. 2001</p>
          <h1 className="font-display text-5xl font-bold leading-[0.9] sm:text-7xl lg:text-[8.5rem]">
            WE GO WHERE<br />OTHERS STOP.
            <span className="mt-2 block h-[1em] overflow-hidden">
              <span key={wi} className="animate-word inline-block text-molten">{WORDS[wi]}.</span>
            </span>
          </h1>
          <p className="mt-8 max-w-xl text-lg text-muted-foreground">
            Precision deep-drilling solutions for energy, mining, and infrastructure — engineered for the most demanding ground on Earth.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#contact" className="rounded-full bg-molten px-8 py-4 font-semibold text-primary-foreground shadow-glow transition hover:scale-[1.03]">Request a Quote</a>
            <a href="#capabilities" className="rounded-full border border-foreground/30 px-8 py-4 font-semibold transition hover:border-primary hover:text-primary">Explore Capabilities</a>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section aria-label="Key figures" className="border-y border-border">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 md:grid-cols-4">
          {[[12000, "+", "Wells drilled"], [40, "+", "Countries"], [25, "", "Years in operation"], [0, "", "Lost-time incidents target"]].map(([n, s, l]) => (
            <div key={l as string}>
              <div className="font-display text-4xl font-bold text-molten md:text-5xl"><Counter to={n as number} suffix={s as string} /></div>
              <div className="mt-2 text-sm text-muted-foreground">{l}</div>
            </div>
          ))}
        </div>
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-6 px-6 pb-10 font-display text-lg font-semibold tracking-widest text-muted-foreground/50">
          {["PETRONOVA", "ATLAS MINING", "GEOTHERMA", "NORDSEA", "KRATON", "TERRAWORKS"].map((c) => <span key={c}>{c}</span>)}
        </div>
      </section>

      {/* CAPABILITIES */}
      <section id="capabilities" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-32">
        <SectionHead k="01 — Capabilities" t="Three disciplines. One standard." />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            ["Oil & Gas", "Onshore and offshore wells to 9,000 m TVD.", offshore, "M4 20h16M8 20V8l4-4 4 4v12"],
            ["Mining Exploration", "Diamond core recovery above 98% in fractured rock.", bit, "M12 3l8 6-8 12L4 9z"],
            ["Geothermal & Infrastructure", "High-temp wells operating at 350°C bottomhole.", geo, "M12 3c3 4 5 7 5 10a5 5 0 01-10 0c0-3 2-6 5-10z"],
          ].map(([t, p, img, d], i) => (
            <article key={t} tabIndex={0} className="reveal group relative h-[460px] overflow-hidden rounded-2xl border border-border bg-card p-8 outline-none focus-visible:ring-2 focus-visible:ring-ring" style={{ transitionDelay: `${i * 120}ms` }}>
              <img src={img} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-700 group-hover:scale-105 group-hover:opacity-40 group-focus-visible:opacity-40" />
              <div className="relative flex h-full flex-col">
                <svg viewBox="0 0 24 24" className="h-10 w-10 fill-none stroke-primary" strokeWidth={1.5} aria-hidden><path d={d} /></svg>
                <h3 className="mt-auto font-display text-3xl font-bold">{t}</h3>
                <p className="mt-3 text-muted-foreground">{p}</p>
                <div className="mt-6 h-px w-12 bg-primary transition-all duration-500 group-hover:w-full" />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ENGINEERED */}
      <section id="about" className="scroll-mt-24 border-y border-border bg-card/40">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-32 lg:grid-cols-2">
          <div className="reveal relative overflow-hidden rounded-2xl">
            <img src={bit} alt="PDC drill bit with polycrystalline diamond cutters" loading="lazy" width={1024} height={1024} className="w-full" />
            <div className="animate-scan absolute inset-x-0 h-px bg-primary shadow-glow" />
            {[["18%", "22%", "PDC cutters · 13 mm"], ["62%", "48%", "Hydraulic nozzles ×6"], ["30%", "78%", "API reg. connection"]].map(([x, y, l]) => (
              <div key={l} className="absolute flex items-center gap-2 text-xs" style={{ left: x, top: y }}>
                <span className="h-2 w-2 rounded-full bg-primary shadow-glow" />
                <span className="glass rounded px-2 py-1">{l}</span>
              </div>
            ))}
          </div>
          <div className="reveal">
            <p className="text-xs uppercase tracking-[0.4em] text-primary">02 — Technology</p>
            <h2 className="mt-4 font-display text-5xl font-bold leading-none md:text-6xl">Engineered to the <span className="text-molten">millimeter.</span></h2>
            <p className="mt-6 text-lg text-muted-foreground">Our proprietary VTX™ steering platform fuses real-time downhole telemetry with predictive geomechanics, holding wellbore trajectory within ±2 mm per 100 m — even through interbedded, high-pressure formations.</p>
            <dl className="mt-10 grid grid-cols-2 gap-6">
              {[["±2 mm", "Trajectory tolerance"], ["37%", "Faster rate of penetration"], ["24/7", "Remote ops center"], ["0.3 s", "Telemetry latency"]].map(([a, b]) => (
                <div key={b} className="border-l border-primary/50 pl-4"><dt className="font-display text-2xl font-bold">{a}</dt><dd className="text-sm text-muted-foreground">{b}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="scroll-mt-24 py-32">
        <div className="mx-auto max-w-7xl px-6"><SectionHead k="03 — Featured projects" t="Proof, measured in meters." /></div>
        <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-6 lg:px-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]">
          {[
            ["Brenna Field", "North Sea, Norway", "6,840 m", offshore],
            ["Hengill Deep", "Hengill, Iceland", "4,450 m", geo],
            ["Kraton Ridge", "Pilbara, Australia", "2,310 m", bit],
            ["Permian Edge", "Texas, USA", "7,120 m", hero],
          ].map(([n, l, d, img]) => (
            <article key={n} className="group relative h-[520px] w-[80vw] max-w-[400px] shrink-0 snap-start overflow-hidden rounded-2xl">
              <img src={img} alt={`${n} drilling site, ${l}`} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-hero-fade" />
              <div className="absolute inset-x-0 bottom-0 p-8">
                <p className="text-xs uppercase tracking-widest text-primary">{l}</p>
                <h3 className="mt-2 font-display text-3xl font-bold">{n}</h3>
                <p className="mt-4 text-sm text-muted-foreground">Depth achieved</p>
                <p className="font-display text-4xl font-bold text-molten">{d}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SAFETY */}
      <section id="safety" className="scroll-mt-24 border-y border-border">
        <div className="reveal mx-auto max-w-7xl px-6 py-32">
          <p className="text-xs uppercase tracking-[0.4em] text-primary">04 — Safety & standards</p>
          <h2 className="mt-6 font-display text-5xl font-bold leading-[0.95] md:text-8xl">Safety isn't a policy.<br /><span className="text-molten">It's physics.</span></h2>
          <ul className="mt-12 flex flex-wrap gap-3">
            {["ISO 9001", "ISO 14001", "ISO 45001", "API Spec Q2", "IADC Member", "IWCF Certified"].map((c) => (
              <li key={c} className="glass rounded-full px-5 py-2 text-sm font-medium">{c}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* QUOTE */}
      <section className="mx-auto max-w-5xl px-6 py-32 text-center">
        <blockquote className="reveal">
          <p className="font-display text-3xl font-semibold leading-tight md:text-5xl">“VorTech reached target depth eleven days ahead of plan — in ground three other contractors had walked away from.”</p>
          <footer className="mt-8 text-muted-foreground">Ingrid Halvorsen · VP Drilling Operations, Nordsea Energy</footer>
        </blockquote>
      </section>

      {/* CTA */}
      <section id="careers" className="bg-molten scroll-mt-24">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-20 text-primary-foreground md:flex-row md:items-center">
          <h2 className="font-display text-4xl font-bold leading-none md:text-6xl">Have a project below the surface?<br />Let's talk.</h2>
          <a href="#contact" className="shrink-0 rounded-full bg-background px-8 py-4 font-semibold text-foreground transition hover:scale-[1.03]">Start a conversation →</a>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mx-auto grid max-w-7xl scroll-mt-24 gap-16 px-6 py-32 lg:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-primary">05 — Contact</p>
          <h2 className="mt-4 font-display text-5xl font-bold">Request a quote.</h2>
          <p className="mt-6 text-muted-foreground">Tell us about the ground, the depth and the deadline. A drilling engineer will respond within one business day.</p>
        </div>
        <ContactForm />
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border bg-card/40">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-4">
          <div><Logo /><p className="mt-4 text-sm text-muted-foreground">Deep-drilling services for energy, mining, geothermal and infrastructure.<br />Houston · Aberdeen · Perth</p></div>
          <FooterCol t="Company" items={NAV} />
          <FooterCol t="Certifications" items={["ISO 9001", "ISO 45001", "API Spec Q2", "IADC"]} />
          <div>
            <h3 className="text-sm font-semibold">Follow</h3>
            <div className="mt-4 flex gap-3">
              {["in", "X", "YT"].map((s) => <a key={s} href="#" aria-label={s} className="grid h-10 w-10 place-items-center rounded-full border border-border text-xs hover:border-primary hover:text-primary">{s}</a>)}
            </div>
          </div>
        </div>
        <p className="border-t border-border py-6 text-center text-xs text-muted-foreground">© 2026 VorTech Drilling Group. Drilled with precision.</p>
      </footer>
    </div>
  );
}

function SectionHead({ k, t }: { k: string; t: string }) {
  return (
    <div className="reveal mb-14">
      <p className="text-xs uppercase tracking-[0.4em] text-primary">{k}</p>
      <h2 className="mt-4 font-display text-5xl font-bold md:text-6xl">{t}</h2>
    </div>
  );
}

function FooterCol({ t, items }: { t: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-sm font-semibold">{t}</h3>
      <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
        {items.map((i) => <li key={i}><a href={`#${i.toLowerCase()}`} className="hover:text-primary">{i}</a></li>)}
      </ul>
    </div>
  );
}

const field = "peer w-full rounded-xl border border-input bg-transparent px-4 pb-2 pt-6 outline-none transition focus:border-primary";
const label = "pointer-events-none absolute left-4 top-4 text-muted-foreground transition-all peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs";

function ContactForm() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => { e.preventDefault(); setSent(true); };
  if (sent) return <div className="glass rounded-2xl p-10"><h3 className="font-display text-3xl font-bold">Thank you.</h3><p className="mt-3 text-muted-foreground">We'll be in touch within one business day.</p></div>;
  return (
    <form onSubmit={submit} className="glass space-y-5 rounded-2xl p-8">
      {[["name", "Name"], ["company", "Company"]].map(([id, l]) => (
        <div key={id} className="relative"><input id={id} required placeholder=" " className={field} /><label htmlFor={id} className={label}>{l}</label></div>
      ))}
      <div className="relative">
        <select id="type" required defaultValue="" className={`${field} appearance-none bg-card`}>
          <option value="" disabled>Select…</option>
          <option>Oil & Gas</option><option>Mining Exploration</option><option>Geothermal</option><option>Infrastructure</option>
        </select>
        <label htmlFor="type" className="pointer-events-none absolute left-4 top-1.5 text-xs text-muted-foreground">Project type</label>
      </div>
      <div className="relative"><textarea id="msg" rows={4} required placeholder=" " className={field} /><label htmlFor="msg" className={label}>Message</label></div>
      <button className="w-full rounded-full bg-molten py-4 font-semibold text-primary-foreground shadow-glow transition hover:scale-[1.01]">Send request</button>
    </form>
  );
}
