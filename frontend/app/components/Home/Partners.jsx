"use client";
import { useState } from "react";
import Image from "next/image";
import pd from "../../assets/pd.png";
import ashrae from "../../assets/ashrae.png";
import amrta from "../../assets/amrta.png";
import unico from "../../assets/unico.png";

/* ---------- Edit these ---------- */
const NAVY = "#013486";
const SPEED_SECONDS = 28; // lower = faster

// Put logos in /public/partners/ (png, svg or webp). If a logo is missing, only the name shows.
const PARTNERS = [
  { name: "Unico System", logo: unico, href: "https://www.unicosystem.co.uk" },
  { name: "ASHRAE", logo: ashrae, href: "https://www.ashrae.org" },
  { name: "AMRTA", logo: amrta, href: "#" },
  { name: "PD HVAC", logo: pd, href: "#" },
];

function PartnerItem({ partner, hidden }) {
  const [failed, setFailed] = useState(!partner.logo);
  const external = partner.href.startsWith("http");
  return (
    <a
      href={partner.href}
      target={external ? "_blank" : undefined}
      rel="noopener noreferrer"
      tabIndex={hidden ? -1 : 0}
      aria-hidden={hidden || undefined}
      className="group/item mx-2.5 flex shrink-0 items-center gap-3 rounded-full bg-white px-5 py-2.5 ring-1 ring-slate-200 transition duration-300 hover:shadow-lg hover:ring-[#00a9d8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00a9d8]"
    >
      {!failed && (
        <Image
          width={32}
          height={32}
          src={partner.logo}
          alt=""
          loading="lazy"
          className="h-8 w-auto max-w-18 object-contain opacity-70 grayscale transition duration-300 group-hover/item:opacity-100 group-hover/item:grayscale-0"
          onError={() => setFailed(true)}
        />
      )}
      <span
        className="whitespace-nowrap text-[15px] font-semibold"
        style={{ color: NAVY }}
      >
        {partner.name}
      </span>
    </a>
  );
}

export default function Partners() {
  // Repeat the list so the track is always wider than the screen, then duplicate it for a seamless loop
  const half = [...PARTNERS, ...PARTNERS];

  return (
    <section
      id="partners"
      aria-label="Our partners"
      className="scroll-mt-20 bg-slate-50 py-12 sm:py-14"
    >
      <style>{`
        @keyframes partners-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .partners-track { animation: partners-marquee ${SPEED_SECONDS}s linear infinite; }
        .partners-viewport:hover .partners-track,
        .partners-viewport:focus-within .partners-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .partners-track { animation: none; } .partners-viewport { overflow-x: auto; } }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h2
          className="text-2xl font-bold tracking-tight sm:text-3xl"
          style={{ color: NAVY }}
        >
          Our Partners
        </h2>
        <div
          className="mx-auto mt-3 h-1 w-14 rounded-full"
          style={{ backgroundColor: NAVY }}
        />
      </div>

      <div
        className="partners-viewport relative mt-8 overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
        }}
      >
        <div className="partners-track flex w-max py-2">
          {half.map((p, i) => (
            <PartnerItem key={`a-${i}`} partner={p} />
          ))}
          {half.map((p, i) => (
            <PartnerItem key={`b-${i}`} partner={p} hidden />
          ))}
        </div>
      </div>
    </section>
  );
}
