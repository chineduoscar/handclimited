"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import slideOne from "../../assets/slide1.png";
import slideTwo from "../../assets/slide2.png";
import slideThree from "../../assets/slide3.png";

/* ---------- Edit these ---------- */
const NAVY = "#013486";
const AUTOPLAY_MS = 6000;

const SLIDES = [
  {
    image: slideOne,
    title: "Electrical, electronics and telecommunication engineering.",
    text: "We design, install and maintain electrical, electronics and telecommunication projects for buildings and for the oil and gas industry.",
    primary: { label: "Contact Us", href: "/contact" },
    secondary: { label: "Learn More", href: "/services" },
  },
  {
    image: slideTwo,
    title: "Air conditioning and ventilation systems for West Africa.",
    text: "From mechanical systems to central air conditioning, we design, install and maintain them, and we represent reputable manufacturers across the sub-region.",
    primary: { label: "Contact Us", href: "/contact" },
    secondary: { label: "Our Services", href: "/services" },
  },
  {
    image: slideThree,
    title: "Reliable engineering support for the oil and gas industry.",
    text: "Our teams handle installation, maintenance and technical support for oil and gas facilities, with safety and quality built into every job.",
    primary: { label: "Contact Us", href: "/contact" },
    secondary: { label: "See Our Projects", href: "/gallery" },
  },
];

const Chevron = ({ dir = "right" }) => (
  <svg
    className="h-5 w-5"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={dir === "right" ? "M9 6l6 6-6 6" : "M15 6l-6 6 6 6"} />
  </svg>
);

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (callback) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", callback);
      return () => mq.removeEventListener("change", callback);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false, // server snapshot
  );
}

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  const count = SLIDES.length;
  const go = useCallback((i) => setIndex((i + count) % count), [count]);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const t = setTimeout(() => go(index + 1), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [index, paused, reducedMotion, go]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured services"
      className="relative h-[78svh] max-h-195 min-h-140 overflow-hidden bg-slate-950 text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      }}
    >
      <style>{`
        @keyframes hero-progress {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>

      {SLIDES.map((s, i) => {
        const active = i === index;
        const Heading = i === 0 ? "h1" : "h2"; // one h1 per page
        return (
          <div
            key={s.title}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            aria-hidden={!active}
            className={`absolute inset-0 transition-opacity duration-700 ${
              active ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <Image
              src={s.image}
              alt=""
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover contrast-[1.1]"
            />

            {/* Brand tint: turns the greys into shades of navy */}
            <div
              aria-hidden="true"
              className="absolute inset-0 mix-blend-multiply"
              style={{ backgroundColor: NAVY, opacity: 0.7 }}
            />

            {/* Darkens the text side so the copy stays readable */}
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, rgba(1,22,60,0.85) 0%, rgba(1,22,60,0.55) 50%, rgba(1,22,60,0.1) 100%), linear-gradient(0deg, rgba(1,22,60,0.55) 0%, rgba(1,22,60,0) 32%)",
              }}
            />

            {/* Extra dimming on small screens */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#01163c]/25 md:hidden"
            />

            <div className="relative mx-auto flex h-full max-w-7xl items-center px-4 pb-16 sm:px-6 lg:px-8">
              <div className="max-w-2xl">
                <Heading className="text-balance text-[2rem] font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.5rem]">
                  {s.title}
                </Heading>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                  {s.text}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href={s.primary.href}
                    tabIndex={active ? 0 : -1}
                    className="rounded-md bg-white px-7 py-3 text-sm font-semibold shadow-sm transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                    style={{ color: NAVY }}
                  >
                    {s.primary.label}
                  </Link>
                  <Link
                    href={s.secondary.href}
                    tabIndex={active ? 0 : -1}
                    className="rounded-md border border-white/70 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    {s.secondary.label}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-0 z-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 pb-6 sm:px-6 lg:px-8">
          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Choose slide"
          >
            {SLIDES.map((s, i) => {
              const isCurrent = i === index;
              const animate = isCurrent && !paused && !reducedMotion;
              return (
                <button
                  key={s.title}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => go(i)}
                  className="group flex h-6 items-center focus:outline-none"
                >
                  <span
                    className={`relative block h-1 overflow-hidden rounded-full bg-white/35 transition-all duration-300 group-hover:bg-white/60 group-focus-visible:ring-2 group-focus-visible:ring-white ${
                      isCurrent ? "w-14" : "w-6"
                    }`}
                  >
                    {isCurrent && (
                      // key restarts the fill whenever the slide changes or autoplay resumes
                      <span
                        key={`${index}-${paused}`}
                        className="absolute inset-0 origin-left bg-white"
                        style={
                          animate
                            ? {
                                animation: `hero-progress ${AUTOPLAY_MS}ms linear forwards`,
                              }
                            : undefined
                        }
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous slide"
              className="flex h-10 w-10 items-center justify-center rounded-md border border-white/40 transition hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Chevron dir="left" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next slide"
              className="flex h-10 w-10 items-center justify-center rounded-md border border-white/40 transition hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Chevron dir="right" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
