"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import hospital from "../../assets/hospital.png";
import airport from "../../assets/airportInstallation.png";
import team from "../../assets/team.png";
import design from "../../assets/design.png";
import install from "../../assets/hvacInstallation.png";
import room from "../../assets/room.png";
import livingRoom from "../../assets/livingroom.png";
import award from "../../assets/award.png";
import slideOne from "../../assets/slide1.png";
import slideTwo from "../../assets/slide2.png";
import slideThree from "../../assets/slide3.png";

const NAVY = "#013486";

// To add a photo: import it above, then add one line here.
// "caption" is optional. It only shows when the photo is opened.
const PHOTOS = [
  { src: team, caption: "Diete-Koki Memorial Hospital, Opolo, Bayelsa State" },
  {
    src: airport,
    caption: "Our team at Murtala Muhammed International Airport, Lagos",
  },
  { src: hospital, caption: "Hospital interior and facility works" },
  { src: room, caption: "Room lighting" },
  { src: livingRoom, caption: "Living room lighting" },
  {
    src: award,
    caption:
      "ARCHIBUILT 2004 Award for Best Innovation Technology, October 2004",
  },
  { src: install },
  { src: design },
  { src: slideOne },
  { src: slideTwo },
  { src: slideThree },
];

const buttonClass =
  "absolute flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-2xl text-white hover:bg-white/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white";

export default function GalleryPage() {
  const [open, setOpen] = useState(null);
  const count = PHOTOS.length;
  const isOpen = open !== null;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i + 1) % count);
      if (e.key === "ArrowLeft") setOpen((i) => (i - 1 + count) % count);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, count]);

  const label = (i) =>
    PHOTOS[i].caption || `H & C Limited project photo ${i + 1}`;

  return (
    <div className="bg-white">
      <section
        className="text-white"
        style={{
          background:
            "linear-gradient(110deg, #012560 0%, #013486 68%, #0759a9 100%)",
        }}
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-white/70">
            Gallery
          </p>
          <h1 className="text-4xl font-bold sm:text-5xl">Our work</h1>
          <p className="mt-5 text-base text-white/75 sm:text-lg">
            Click any photo to see it in full.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 py-12 sm:px-6 md:grid-cols-3 lg:grid-cols-4 lg:px-8">
        {PHOTOS.map((p, i) => (
          <button
            key={p.src.src}
            type="button"
            onClick={() => setOpen(i)}
            className="group relative aspect-4/3 cursor-zoom-in overflow-hidden rounded-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-[#013486]"
            style={{ backgroundColor: NAVY }}
          >
            <Image
              src={p.src}
              alt={label(i)}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
              className="object-cover transition duration-300 group-hover:scale-105"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center bg-[#013486]/55 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#013486] shadow-lg">
                ⤢ View full
              </span>
            </span>
          </button>
        ))}
      </section>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={label(open)}
          className="fixed inset-0 z-60 flex flex-col items-center justify-center bg-black/90 px-4 py-20"
        >
          <div className="relative h-full w-full max-w-5xl">
            <Image
              key={PHOTOS[open].src.src}
              src={PHOTOS[open].src}
              alt={label(open)}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
          {PHOTOS[open].caption && (
            <p className="mt-4 text-center text-white">
              {PHOTOS[open].caption}
            </p>
          )}

          <button
            type="button"
            onClick={() => setOpen(null)}
            aria-label="Close"
            className={`${buttonClass} right-4 top-4`}
          >
            ×
          </button>
          <button
            type="button"
            onClick={() => setOpen((open - 1 + count) % count)}
            aria-label="Previous photo"
            className={`${buttonClass} bottom-4 left-4`}
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => setOpen((open + 1) % count)}
            aria-label="Next photo"
            className={`${buttonClass} bottom-4 right-4`}
          >
            ›
          </button>
        </div>
      )}
    </div>
  );
}
