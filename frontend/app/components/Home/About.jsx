"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import aboutOne from "../../assets/slide3.png";
import aboutTwo from "../../assets/aboutImg.png";

const NAVY = "#013486";

const IMAGES = [
  { src: aboutOne, alt: "H & C engineers installing an air conditioning unit" },
  { src: aboutTwo, alt: "H & C team on site" },
];

const STATS = [
  { end: 23, suffix: "Years", label: "Experience" },
  { end: 100, suffix: "Plus", label: "Professionals" },
  { end: 200, suffix: "Plus", label: "Installations" },
  { end: 300, suffix: "Plus", label: "Services" },
];

/* ---------- Count-up that starts when scrolled into view ---------- */
function CountUp({ end, duration = 2000 }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect(); // count only once

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setValue(end);
          return;
        }

        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3); // ease-out
          setValue(Math.round(eased * end));
          if (progress < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [end, duration]);

  return <span ref={ref}>{value}</span>;
}

const Chevron = ({ dir }) => (
  <svg
    className="h-5 w-5"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={dir === "right" ? "M9 6l6 6-6 6" : "M15 6l-6 6 6 6"} />
  </svg>
);

/* ---------- Heading underline (navy bar on a grey line) ---------- */
const Underline = ({ center = false }) => (
  <div
    className={`relative mt-3 h-px w-40 bg-gray-200 ${center ? "mx-auto" : ""}`}
  >
    <span
      className="absolute top-0 h-0.5 w-14"
      style={{
        backgroundColor: NAVY,
        left: center ? "50%" : "0",
        transform: center ? "translate(-50%, -50%)" : "translateY(-50%)",
      }}
    />
  </div>
);

export default function About() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = IMAGES.length;
  const go = useCallback((i) => setIndex((i + count) % count), [count]);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => go(index + 1), 5000);
    return () => clearTimeout(t);
  }, [index, paused, go]);

  return (
    <section id="about" className="scroll-mt-20">
      {/* ---------- Who we are ---------- */}
      <div className="bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2
              className="text-2xl font-bold tracking-tight sm:text-3xl"
              style={{ color: NAVY }}
            >
              About Us
            </h2>
            <Underline center />
            <p className="mt-3 text-base text-gray-500">
              Exploring today for tomorrow.
            </p>
          </div>

          <div className="mt-8 grid items-center gap-8 md:grid-cols-[5fr_6fr] md:gap-12">
            {/* Image slider: smaller photo with an offset navy block behind */}
            <div className="relative mx-auto w-full max-w-md pb-3 pl-3">
              <div
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-2/3 w-2/3 rounded-md"
                style={{ backgroundColor: NAVY }}
              />

              <div
                className="relative aspect-5/4 overflow-hidden rounded-md shadow-lg"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                aria-roledescription="carousel"
                aria-label="About H & C Limited"
              >
                {IMAGES.map((img, i) => (
                  <Image
                    key={img.alt}
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 768px) 448px, 100vw"
                    className={`object-cover transition-opacity duration-700 ${
                      i === index ? "opacity-100" : "opacity-0"
                    }`}
                  />
                ))}

                {/* Controls tucked into the bottom-right corner */}
                <div className="absolute bottom-0 right-0 flex rounded-tl-md bg-white p-1.5 pb-0 pr-0">
                  {["left", "right"].map((dir) => (
                    <button
                      key={dir}
                      type="button"
                      onClick={() => go(index + (dir === "left" ? -1 : 1))}
                      aria-label={
                        dir === "left" ? "Previous image" : "Next image"
                      }
                      className="ml-px flex h-10 w-10 items-center justify-center bg-[#013486] text-white transition hover:brightness-125 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
                    >
                      <Chevron dir={dir} />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Text */}
            <div>
              <h3
                className="text-xl font-bold sm:text-2xl"
                style={{ color: NAVY }}
              >
                Who We Are
              </h3>
              <Underline />

              <p className="mt-5 text-sm leading-relaxed text-gray-600 sm:text-base">
                H & C Limited is a team of experienced professionals providing
                building, electrical and mechanical engineering services. We are
                committed to delivering quality services and meeting our
                clients&apos; needs. We are also the sole distributors of air
                conditioning products across the West African sub-region.
              </p>

              <Link
                href="/about"
                className="group mt-5 inline-flex items-center gap-1.5 rounded-full px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-125 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#013486] focus-visible:ring-offset-2"
                style={{ backgroundColor: NAVY }}
              >
                Read More
                <span className="transition-transform group-hover:translate-x-1">
                  <Chevron dir="right" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- Stats band (navy) ---------- */}
      <div
        className="py-10 text-white sm:py-12"
        style={{ backgroundColor: NAVY }}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-8 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
          {STATS.map((s) => (
            <div key={s.label} className="text-center md:text-left">
              <div className="flex items-baseline justify-center gap-1.5 md:justify-start">
                <span className="text-4xl font-bold tabular-nums sm:text-5xl">
                  <CountUp end={s.end} />
                </span>
                <span className="text-base font-semibold text-white/80">
                  {s.suffix}
                </span>
              </div>
              <p className="mt-1.5 text-sm font-medium text-white/70">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
