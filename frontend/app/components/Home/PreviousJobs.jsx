"use client";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import hospital from "../../assets/hospital.png";
import airport from "../../assets/airportInstallation.png";
import hospitalInstallation from "../../assets/team.png";

const NAVY = "#013486";
const SEE_MORE_HREF = "/gallery";

const JOBS = [
  {
    image: hospitalInstallation,
    title: "Diete-Koki Memorial Hospital",
    text: "HVAC installation, air conditioning and commissioning works at Diete-Koki Memorial Hospital, Opolo, Bayelsa State.",
  },
  {
    image: airport,
    title: "Murtala Muhammed International Airport",
    text: "Specialised HVAC installation and technical maintenance works carried out by our engineering team at Lagos International Airport.",
  },
  {
    image: hospital,
    title: "Hospital Interior & Facility Works",
    text: "Interior finishing, lighting, ceiling installations and facility improvement works, delivering functional and comfortable healthcare environments.",
  },
];

const Icon = ({ d, className = "h-5 w-5" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);

/* Image with a tidy fallback if the file is missing */
function Photo({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        className={`flex items-center justify-center text-white/50 ${className}`}
        style={{ backgroundColor: NAVY }}
      >
        <Icon
          className="h-10 w-10"
          d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7zm0 9 5-5 4 4 3-3 6 6"
        />
      </div>
    );
  }
  return (
    <Image
      src={src}
      width={1200}
      height={900}
      sizes="(min-width: 1024px) 66vw, 100vw"
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

const arrowClass =
  "absolute top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white";

export default function PreviousJobs() {
  const [openIndex, setOpenIndex] = useState(null);
  const count = JOBS.length;

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (d) => setOpenIndex((i) => (i === null ? i : (i + d + count) % count)),
    [count],
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [openIndex, close, step]);

  const current = openIndex !== null ? JOBS[openIndex] : null;

  return (
    <section id="gallery" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            className="text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: NAVY }}
          >
            Previous Jobs
          </h2>
          <div
            className="mx-auto mt-4 h-1 w-14 rounded-full"
            style={{ backgroundColor: NAVY }}
          />
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            Preeminent provider of superior comfort solutions for residential
            and commercial environments.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {JOBS.map((job, i) => (
            <button
              key={job.title}
              type="button"
              onClick={() => setOpenIndex(i)}
              aria-label={`View ${job.title}`}
              className="group flex flex-col text-left focus:outline-none"
            >
              <div className="w-full overflow-hidden rounded-xl bg-slate-100 shadow-sm ring-1 ring-slate-200 transition group-hover:shadow-xl group-focus-visible:ring-2 group-focus-visible:ring-[#013486]">
                <Photo
                  src={job.image}
                  alt={job.title}
                  className="aspect-4/3 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3
                className="mt-4 text-lg font-semibold"
                style={{ color: NAVY }}
              >
                {job.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                {job.text}
              </p>
            </button>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href={SEE_MORE_HREF}
            className="inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-125 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#013486] focus-visible:ring-offset-2"
            style={{ backgroundColor: NAVY }}
          >
            See More
            <Icon className="h-4 w-4" d="M5 12h14M13 6l6 6-6 6" />
          </Link>
        </div>
      </div>

      {/* Lightbox: shows the whole photo without cropping */}
      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          className="fixed inset-0 z-60 flex items-center justify-center bg-black/85 p-4 sm:p-8"
          onClick={close}
        >
          <figure
            className="w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Photo
              key={current.image}
              src={current.image}
              alt={current.title}
              className="max-h-[70svh] min-h-60 w-full rounded-lg object-contain"
            />
            <figcaption className="mt-4 text-center text-white">
              <p className="text-lg font-semibold">{current.title}</p>
              <p className="mt-1 text-sm text-white/70">{current.text}</p>
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Icon className="h-6 w-6" d="M6 6l12 12M18 6L6 18" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            aria-label="Previous"
            className={`${arrowClass} left-3 sm:left-6`}
          >
            <Icon className="h-6 w-6" d="M15 6l-6 6 6 6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            aria-label="Next"
            className={`${arrowClass} right-3 sm:right-6`}
          >
            <Icon className="h-6 w-6" d="M9 6l6 6-6 6" />
          </button>
        </div>
      )}
    </section>
  );
}
