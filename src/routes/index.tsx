import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Activity, Globe, Menu, Pause, Play, Radio, ShieldCheck, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { LanguageProvider, languages, useLanguage } from "@/lib/language";
import hero from "@/assets/hero-rig.jpg";
import oilRigHero from "@/assets/oil-rig-hero.jpg";
import bit from "@/assets/drill-bit.jpg";
import offshore from "@/assets/offshore-daylight.jpg";
import mining from "@/assets/mining-field-branded.jpg";
import crew from "@/assets/drilling-crew-branded.jpg";
import geo from "@/assets/proj-geo.jpg";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "VorTech — Oil Rig Services & Precision Drilling" },
      {
        name: "description",
        content:
          "VorTech oil rig services and precision drilling for onshore and offshore energy projects, with expertise in mining, geothermal and infrastructure.",
      },
      { property: "og:title", content: "VorTech — Oil Rig Services & Precision Drilling" },
      {
        property: "og:description",
        content:
          "Oil rig services and precision drilling for onshore and offshore energy projects.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <LanguageProvider>
      <Index />
    </LanguageProvider>
  ),
});

const NAV = ["Capabilities", "Projects", "Safety", "About", "Careers", "Contact"];
const WORDS = ["DEEPER", "FURTHER", "HARDER"];

const HERO_SCENES = [
  {
    id: "offshore",
    title: "Offshore Deepwater",
    sector: "North Sea · Sector 4B",
    summary:
      "Automated managed-pressure drilling in ultra-deep marine reservoirs with continuous BOP integrity.",
    image: oilRigHero,
    alt: "Offshore oil rig with a tall drilling derrick, deck cranes and ocean surroundings",
    depth: "6,840 m",
    ropBase: 18.2,
    tempBase: 142,
    drift: "±1.4 mm",
  },
  {
    id: "onshore",
    title: "Onshore Heavy Rig",
    sector: "Permian Basin · Rig VT-19",
    summary:
      "High-torque directional steerable assembly cutting extended-reach horizontal laterals through hard shale.",
    image: hero,
    alt: "Heavy onshore drilling rig operating under twilight sky",
    depth: "7,120 m",
    ropBase: 21.6,
    tempBase: 168,
    drift: "±1.8 mm",
  },
  {
    id: "mining",
    title: "Mining Exploration",
    sector: "Pilbara Craton · Core-07",
    summary:
      "Wireline diamond coring delivering undisturbed structural samples across fractured iron-ore formations.",
    image: mining,
    alt: "Mining exploration drilling rig operating in arid mineral terrain",
    depth: "2,310 m",
    ropBase: 12.4,
    tempBase: 84,
    drift: "±0.9 mm",
  },
  {
    id: "geothermal",
    title: "High-Temp Geothermal",
    sector: "Hengill Rift · Well HG-12",
    summary:
      "Supercritical closed-loop geothermal completion engineered for 350°C volcanic basalt reservoirs.",
    image: geo,
    alt: "Geothermal deep-drilling operation in volcanic terrain",
    depth: "4,450 m",
    ropBase: 15.1,
    tempBase: 348,
    drift: "±1.6 mm",
  },
] as const;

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
    <a
      href="#top"
      className="flex items-center gap-2 font-display text-lg font-bold tracking-tight"
    >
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
  return (
    <span ref={ref}>
      {v.toLocaleString()}
      {suffix}
    </span>
  );
}

function Index() {
  const { language, setLanguage, t } = useLanguage();
  useReveal();
  const [scrolled, setScrolled] = useState(false);
  const [wi, setWi] = useState(0);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isLive, setIsLive] = useState(true);
  const [tickCount, setTickCount] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  useEffect(() => {
    if (!isLive) return;
    const wordId = setInterval(() => {
      setWi((i) => (i + 1) % WORDS.length);
      setTickCount((c) => c + 1);
    }, 2400);
    const sceneId = setInterval(() => {
      setSceneIdx((s) => (s + 1) % HERO_SCENES.length);
    }, 6500);
    return () => {
      clearInterval(wordId);
      clearInterval(sceneId);
    };
  }, [isLive]);

  const activeScene = HERO_SCENES[sceneIdx] ?? HERO_SCENES[0];
  const ropDelta = ((tickCount % 3) - 1) * 0.2;
  const tempDelta = tickCount % 2 === 0 ? 0 : 1;
  const liveRop = (activeScene.ropBase + ropDelta).toFixed(1);
  const liveTemp = activeScene.tempBase + tempDelta;

  return (
    <div id="top" className="relative overflow-x-hidden">
      {/* NAV */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "glass py-3" : "glass py-4"}`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6" aria-label="Main">
          <div className="flex items-center gap-3 lg:gap-5">
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger
                aria-label="Language"
                className="glass h-9 w-[86px] shrink-0 gap-1.5 px-2.5 text-xs font-medium uppercase"
              >
                <Globe className="h-3.5 w-3.5 shrink-0 text-primary" />
                <SelectValue>{language}</SelectValue>
              </SelectTrigger>
              <SelectContent className="glass-menu max-h-72">
                {Object.entries(languages).map(([code, name]) => (
                  <SelectItem key={code} value={code}>
                    <span className="inline-flex items-center gap-2">
                      <span className="w-6 text-[10px] font-semibold uppercase text-primary">
                        {code}
                      </span>
                      <span>{name}</span>
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Logo />
          </div>
          <ul className="hidden gap-5 text-xs text-foreground/80 xl:flex">
            {NAV.map((n) => (
              <li key={n}>
                <a
                  href={`#${n.toLowerCase()}`}
                  className="transition-colors hover:text-primary focus-visible:text-primary"
                >
                  {t(n)}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="hidden rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition hover:shadow-glow xl:inline-block"
          >
            {t("Request a Quote")}
          </a>
          <Button
            variant="ghost"
            size="icon"
            className="xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </nav>
        {open && (
          <ul className="glass-menu mx-6 mt-3 rounded-lg p-4 xl:hidden">
            {NAV.map((n) => (
              <li key={n}>
                <a
                  onClick={() => setOpen(false)}
                  href={`#${n.toLowerCase()}`}
                  className="block py-2"
                >
                  {t(n)}
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      {/* HERO */}
      <section className="relative flex min-h-[700px] items-end pb-10 pt-28 sm:min-h-[760px] sm:pb-14">
        {HERO_SCENES.map((scene, idx) => (
          <img
            key={scene.id}
            src={scene.image}
            alt={scene.alt}
            width={1920}
            height={1088}
            fetchPriority={idx === 0 ? "high" : "auto"}
            loading={idx === 0 ? "eager" : "lazy"}
            className={`absolute inset-0 h-full w-full object-cover object-[70%_center] transition-opacity duration-700 lg:object-center ${idx === sceneIdx ? "opacity-100" : "opacity-0"}`}
            aria-hidden={idx !== sceneIdx}
          />
        ))}
        <div className="absolute inset-0 bg-oil-rig-fade" />
        <div className="relative mx-auto w-full max-w-7xl px-6">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 flex flex-wrap items-center gap-2.5">
                <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-primary">
                  <span
                    className={`h-2 w-2 rounded-full ${isLive ? "animate-live-dot bg-primary shadow-glow" : "bg-muted-foreground"}`}
                  />
                  {t(isLive ? "LIVE RIG TELEMETRY" : "PAUSED")}
                </span>
                <button
                  type="button"
                  onClick={() => setIsLive((prev) => !prev)}
                  aria-label={t(isLive ? "Pause live feed" : "Resume live feed")}
                  className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-foreground/90 transition hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {isLive ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                  <span>{t(isLive ? "Pause" : "Play")}</span>
                </button>
                <span className="text-[10px] uppercase tracking-widest text-foreground/75">
                  {t("VorTech · Onshore & offshore")}
                </span>
              </div>

              <h1 className="max-w-xl font-display text-3xl font-bold leading-[1.08] sm:text-4xl lg:text-[4rem]">
                {t("Oil Rig Services")}
              </h1>
              <p className="mt-5 max-w-xl font-display text-lg font-semibold leading-tight sm:text-2xl">
                {t("WE GO WHERE")} {t("OTHERS STOP.")}
                <span className="mt-2 block h-[1em] overflow-hidden">
                  <span key={wi} className="animate-word inline-block text-molten">
                    {t(WORDS[wi] ?? "DEEPER")}.
                  </span>
                </span>
              </p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-foreground/85 sm:text-base">
                {t(
                  "Oil rig services and precision drilling for onshore and offshore energy projects.",
                )}
              </p>
              <p className="mt-2 max-w-xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {t(activeScene.summary)}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="rounded-lg bg-molten px-5 py-3 font-semibold text-primary-foreground shadow-glow transition hover:scale-[1.03]"
                >
                  {t("Request a Quote")}
                </a>
                <a
                  href="#capabilities"
                  className="glass rounded-lg px-5 py-3 font-semibold transition hover:border-primary hover:text-primary"
                >
                  {t("Explore Capabilities")}
                </a>
              </div>
            </div>

            {/* LIVE TELEMETRY HUD */}
            <aside
              aria-label={t("LIVE RIG TELEMETRY")}
              className="glass rounded-xl p-5 lg:col-span-5"
            >
              <div className="flex items-start justify-between gap-4 border-b border-border/70 pb-4">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-primary">
                    {t("Active Fleet Sector")}
                  </p>
                  <h2 className="mt-1 font-display text-xl font-bold">{t(activeScene.title)}</h2>
                  <p className="text-xs text-muted-foreground">{t(activeScene.sector)}</p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-2.5 py-1 text-[10px] font-semibold text-primary">
                  <Radio className="h-3 w-3" />
                  {t("VTX™ Steering Active")}
                </span>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-4">
                <div className="rounded-lg border border-border/60 bg-background/40 p-3">
                  <dt className="text-[11px] text-muted-foreground">{t("Target Depth")}</dt>
                  <dd className="mt-1 font-display text-xl font-bold tabular-nums text-foreground">
                    {activeScene.depth}
                  </dd>
                </div>
                <div className="rounded-lg border border-border/60 bg-background/40 p-3">
                  <dt className="text-[11px] text-muted-foreground">{t("Rate of Penetration")}</dt>
                  <dd className="mt-1 font-display text-xl font-bold tabular-nums text-molten">
                    {liveRop} m/hr
                  </dd>
                </div>
                <div className="rounded-lg border border-border/60 bg-background/40 p-3">
                  <dt className="text-[11px] text-muted-foreground">{t("Bottomhole Temp")}</dt>
                  <dd className="mt-1 font-display text-xl font-bold tabular-nums text-foreground">
                    {liveTemp}°C
                  </dd>
                </div>
                <div className="rounded-lg border border-border/60 bg-background/40 p-3">
                  <dt className="text-[11px] text-muted-foreground">{t("Trajectory Drift")}</dt>
                  <dd className="mt-1 font-display text-xl font-bold tabular-nums text-foreground">
                    {activeScene.drift}
                  </dd>
                </div>
              </dl>

              <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-3 text-[11px] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                  {t("Zero LTI · 24/7 Remote Ops")}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-primary">
                  <Activity className="h-3 w-3" />
                  0.3 s
                </span>
              </div>
            </aside>
          </div>

          {/* HERO SCENE SWITCHER */}
          <div
            className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
            role="tablist"
            aria-label={t("Active Fleet Sector")}
          >
            {HERO_SCENES.map((scene, idx) => {
              const active = idx === sceneIdx;
              return (
                <button
                  key={scene.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSceneIdx(idx)}
                  className={`glass group relative overflow-hidden rounded-lg px-3.5 py-2.5 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    active ? "border-primary bg-primary/15" : "opacity-80 hover:opacity-100"
                  }`}
                >
                  <span className="block text-[10px] font-semibold uppercase tracking-widest text-primary">
                    0{idx + 1} · {t(scene.sector)}
                  </span>
                  <span className="mt-0.5 block truncate font-display text-xs font-semibold sm:text-sm">
                    {t(scene.title)}
                  </span>
                  <span
                    className={`mt-2 block h-0.5 rounded-full transition-all duration-500 ${
                      active ? "w-full bg-primary" : "w-6 bg-border group-hover:w-12"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section aria-label="Key figures" className="border-y border-border">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 md:grid-cols-4">
          {[
            [12000, "+", "Wells drilled"],
            [40, "+", "Countries"],
            [25, "", "Years in operation"],
            [0, "", "Lost-time incidents target"],
          ].map(([n, s, l]) => (
            <div key={l as string}>
              <div className="font-display text-4xl font-bold text-molten md:text-5xl">
                <Counter to={n as number} suffix={s as string} />
              </div>
              <div className="mt-2 text-sm text-muted-foreground">{t(l as string)}</div>
            </div>
          ))}
        </div>
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-6 px-6 pb-10 font-display text-lg font-semibold tracking-widest text-muted-foreground/50">
          {["PETRONOVA", "ATLAS MINING", "GEOTHERMA", "NORDSEA", "KRATON", "TERRAWORKS"].map(
            (c) => (
              <span key={c}>{c}</span>
            ),
          )}
        </div>
      </section>

      {/* CAPABILITIES */}
      <section id="capabilities" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-32">
        <SectionHead k="01 — Capabilities" t="Oil rig expertise. From deck to depth." />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            [
              "Oil Rig Services",
              "Onshore and offshore drilling services for oil and gas projects.",
              offshore,
              "M4 20h16M8 20V8l4-4 4 4v12",
            ],
            [
              "Mining Exploration",
              "Diamond core recovery above 98% in fractured rock.",
              mining,
              "M12 3l8 6-8 12L4 9z",
            ],
            [
              "Geothermal & Infrastructure",
              "High-temp wells operating at 350°C bottomhole.",
              geo,
              "M12 3c3 4 5 7 5 10a5 5 0 01-10 0c0-3 2-6 5-10z",
            ],
          ].map(([title, p, img, d], i) => (
            <article
              key={title}
              tabIndex={0}
              className="reveal group relative flex flex-col overflow-hidden rounded-lg border border-border bg-card outline-none focus-visible:ring-2 focus-visible:ring-ring"
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={img}
                  alt={`${title} drilling operations`}
                  loading="lazy"
                  width={1536}
                  height={1024}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="glass relative flex flex-1 flex-col p-6">
                <svg
                  viewBox="0 0 24 24"
                  className="h-10 w-10 fill-none stroke-primary"
                  strokeWidth={1.5}
                  aria-hidden
                >
                  <path d={d} />
                </svg>
                <h3 className="mt-5 font-display text-2xl font-bold">{t(title)}</h3>
                <p className="mt-3 text-muted-foreground">{t(p)}</p>
                <div className="mt-6 h-px w-12 bg-primary transition-all duration-500 group-hover:w-full" />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ENGINEERED */}
      <section id="about" className="scroll-mt-24 border-y border-border bg-glass-surface">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-32 lg:grid-cols-2">
          <div className="reveal relative overflow-hidden rounded-lg">
            <img
              src={bit}
              alt="PDC drill bit with polycrystalline diamond cutters"
              loading="lazy"
              width={1024}
              height={1024}
              className="w-full"
            />
            <div className="animate-scan absolute inset-x-0 h-px bg-primary shadow-glow" />
            {[
              ["18%", "22%", "PDC cutters · 13 mm"],
              ["62%", "48%", "Hydraulic nozzles ×6"],
              ["30%", "78%", "API reg. connection"],
            ].map(([x, y, l]) => (
              <div
                key={l}
                className="absolute flex items-center gap-2 text-xs"
                style={{ left: x, top: y }}
              >
                <span className="h-2 w-2 rounded-full bg-primary shadow-glow" />
                <span className="glass rounded px-2 py-1">{t(l)}</span>
              </div>
            ))}
          </div>
          <div className="reveal">
            <p className="text-xs uppercase tracking-[0.4em] text-primary">
              {t("02 — Technology")}
            </p>
            <h2 className="mt-4 font-display text-5xl font-bold leading-none md:text-6xl">
              {t("Engineered to the")} <span className="text-molten">{t("millimeter.")}</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              {t(
                "Our proprietary VTX™ steering platform fuses real-time downhole telemetry with predictive geomechanics, holding wellbore trajectory within ±2 mm per 100 m — even through interbedded, high-pressure formations.",
              )}
            </p>
            <dl className="mt-10 grid grid-cols-2 gap-6">
              {[
                ["±2 mm", "Trajectory tolerance"],
                ["37%", "Faster rate of penetration"],
                ["24/7", "Remote ops center"],
                ["0.3 s", "Telemetry latency"],
              ].map(([a, b]) => (
                <div key={b} className="border-l border-primary/50 pl-4">
                  <dt className="font-display text-2xl font-bold">{a}</dt>
                  <dd className="text-sm text-muted-foreground">{t(b)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="scroll-mt-24 py-32">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHead k="03 — Featured projects" t="Proof, measured in meters." />
        </div>
        <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-6 lg:px-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]">
          {[
            ["Brenna Field", "North Sea, Norway", "6,840 m", offshore],
            ["Hengill Deep", "Hengill, Iceland", "4,450 m", geo],
            ["Kraton Ridge", "Pilbara, Australia", "2,310 m", mining],
            ["Permian Edge", "Texas, USA", "7,120 m", hero],
          ].map(([n, l, d, img]) => (
            <article
              key={n}
              className="group relative h-[520px] w-[80vw] max-w-[400px] shrink-0 snap-start overflow-hidden rounded-lg"
            >
              <img
                src={img}
                alt={`${n} drilling site, ${l}`}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="glass absolute inset-x-0 bottom-0 p-8">
                <p className="text-xs uppercase tracking-widest text-primary">{l}</p>
                <h3 className="mt-2 font-display text-3xl font-bold">{n}</h3>
                <p className="mt-4 text-sm text-muted-foreground">{t("Depth achieved")}</p>
                <p className="font-display text-4xl font-bold text-molten">{d}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SAFETY */}
      <section id="safety" className="scroll-mt-24 border-y border-border">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <img
            src={crew}
            alt="Drilling engineers in protective equipment conducting a site safety briefing"
            loading="lazy"
            width={1536}
            height={1024}
            className="mb-12 aspect-[3/2] w-full rounded-lg object-cover md:aspect-[21/9]"
          />
          <div className="reveal">
            <p className="text-xs uppercase tracking-[0.4em] text-primary">
              {t("04 — Safety & standards")}
            </p>
            <h2 className="mt-6 font-display text-5xl font-bold leading-[0.95] md:text-8xl">
              {t("Safety isn't a policy.")}
              <br />
              <span className="text-molten">{t("It's physics.")}</span>
            </h2>
            <ul className="mt-12 flex flex-wrap gap-3">
              {[
                "ISO 9001",
                "ISO 14001",
                "ISO 45001",
                "API Spec Q2",
                "IADC Member",
                "IWCF Certified",
              ].map((c) => (
                <li key={c} className="glass rounded-full px-5 py-2 text-sm font-medium">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="mx-auto max-w-5xl px-6 py-32 text-center">
        <blockquote className="reveal">
          <p className="font-display text-3xl font-semibold leading-tight md:text-5xl">
            {t(
              "“VorTech reached target depth eleven days ahead of plan — in ground three other contractors had walked away from.”",
            )}
          </p>
          <footer className="mt-8 text-muted-foreground">
            {t("Ingrid Halvorsen · VP Drilling Operations, Nordsea Energy")}
          </footer>
        </blockquote>
      </section>

      {/* CTA */}
      <section id="careers" className="bg-molten scroll-mt-24">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-20 text-primary-foreground md:flex-row md:items-center">
          <h2 className="font-display text-4xl font-bold leading-none md:text-6xl">
            {t("Have a project below the surface?")}
            <br />
            {t("Let's talk.")}
          </h2>
          <a
            href="#contact"
            className="shrink-0 rounded-full bg-background px-8 py-4 font-semibold text-foreground transition hover:scale-[1.03]"
          >
            {t("Start a conversation →")}
          </a>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="mx-auto grid max-w-7xl scroll-mt-24 gap-16 px-6 py-32 lg:grid-cols-2"
      >
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-primary">{t("05 — Contact")}</p>
          <h2 className="mt-4 font-display text-5xl font-bold">{t("Request a quote.")}</h2>
          <p className="mt-6 text-muted-foreground">
            {t(
              "Tell us about the ground, the depth and the deadline. A drilling engineer will respond within one business day.",
            )}
          </p>
        </div>
        <ContactForm />
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border bg-glass-surface">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-4 text-sm text-muted-foreground">
              {t(
                "Oil rig services and deep-drilling expertise for energy, mining and infrastructure.",
              )}
              <br />
              Houston · Aberdeen · Perth
            </p>
          </div>
          <FooterCol t="Company" items={NAV} />
          <FooterCol t="Certifications" items={["ISO 9001", "ISO 45001", "API Spec Q2", "IADC"]} />
          <div>
            <h3 className="text-sm font-semibold">{t("Follow")}</h3>
            <div className="mt-4 flex gap-3">
              {["in", "X", "YT"].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="grid h-10 w-10 place-items-center rounded-full border border-border text-xs hover:border-primary hover:text-primary"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>
        <p className="border-t border-border py-6 text-center text-xs text-muted-foreground">
          © 2026 VorTech Drilling Group. {t("Drilled with precision.")}
        </p>
      </footer>
    </div>
  );
}

function SectionHead({ k, t: title }: { k: string; t: string }) {
  const { t } = useLanguage();
  return (
    <div className="reveal mb-14">
      <p className="text-xs uppercase tracking-[0.4em] text-primary">{t(k)}</p>
      <h2 className="mt-4 font-display text-5xl font-bold md:text-6xl">{t(title)}</h2>
    </div>
  );
}

function FooterCol({ t: title, items }: { t: string; items: string[] }) {
  const { t } = useLanguage();
  return (
    <div>
      <h3 className="text-sm font-semibold">{t(title)}</h3>
      <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
        {items.map((i) => (
          <li key={i}>
            <a href={`#${i.toLowerCase()}`} className="hover:text-primary">
              {t(i)}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

const field =
  "peer w-full rounded-xl border border-input bg-transparent px-4 pb-2 pt-6 outline-none transition focus:border-primary";
const label =
  "pointer-events-none absolute left-4 top-4 text-muted-foreground transition-all peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs";

function ContactForm() {
  const { t } = useLanguage();
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };
  if (sent)
    return (
      <div className="glass rounded-lg p-10">
        <h3 className="font-display text-3xl font-bold">{t("Thank you.")}</h3>
        <p className="mt-3 text-muted-foreground">
          {t("We'll be in touch within one business day.")}
        </p>
      </div>
    );
  return (
    <form onSubmit={submit} className="glass space-y-5 rounded-lg p-8">
      {[
        ["name", "Name"],
        ["company", "Company"],
      ].map(([id, l]) => (
        <div key={id} className="relative">
          <input id={id} required placeholder=" " className={field} />
          <label htmlFor={id} className={label}>
            {t(l)}
          </label>
        </div>
      ))}
      <div className="relative">
        <select id="type" required defaultValue="" className={`${field} appearance-none bg-card`}>
          <option value="" disabled>
            {t("Select…")}
          </option>
          <option>{t("Oil Rig Services")}</option>
          <option>{t("Oil & Gas")}</option>
          <option>{t("Mining Exploration")}</option>
          <option>{t("Geothermal")}</option>
          <option>{t("Infrastructure")}</option>
        </select>
        <label
          htmlFor="type"
          className="pointer-events-none absolute left-4 top-1.5 text-xs text-muted-foreground"
        >
          {t("Project type")}
        </label>
      </div>
      <div className="relative">
        <textarea id="msg" rows={4} required placeholder=" " className={field} />
        <label htmlFor="msg" className={label}>
          {t("Message")}
        </label>
      </div>
      <Button
        type="submit"
        className="h-12 w-full bg-molten font-semibold text-primary-foreground shadow-glow"
      >
        {t("Send request")}
      </Button>
    </form>
  );
}
