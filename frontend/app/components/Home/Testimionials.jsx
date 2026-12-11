"use client";
import { useState } from "react";
import Image from "next/image";

/* ---------- Edit these ---------- */
const NAVY = "#013486";

const TESTIMONIALS = [
  {
    quote:
      "The team demonstrated professionalism throughout the project. Their attention to detail, quality of work and commitment to delivering a reliable installation were impressive.",
    name: "Emeka Okafor",
    photo: "",
  },
  {
    quote:
      "We appreciated their approach to the project. The engineers were knowledgeable, communicated clearly and ensured the work was completed to the required specifications.",
    name: "Chika Nwosu",
    photo: "",
  },
  {
    quote:
      "Working with the team was a good experience. They handled the technical requirements carefully and maintained a professional attitude throughout the installation process.",
    name: "Tunde Adeyemi",
    photo: "",
  },
];

const initials = (name) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

function Avatar({ name, photo }) {
  const [failed, setFailed] = useState(false);
  if (photo && !failed) {
    return (
      <Image
        width={48}
        height={48}
        src={photo}
        alt=""
        className="h-12 w-12 rounded-full object-cover"
        onError={() => setFailed(true)}
      />
    );
  }
  return (
    <span
      className="flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold text-white"
      style={{ backgroundColor: NAVY }}
      aria-hidden="true"
    >
      {initials(name)}
    </span>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-20 bg-slate-50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <h2
            className="text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: NAVY }}
          >
            What People Said
          </h2>
          <div
            className="mx-auto mt-4 h-1 w-14 rounded-full"
            style={{ backgroundColor: NAVY }}
          />
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            Opinions of clients who have used our products and services.
          </p>
        </div>

        {/* Cards: swipeable row on mobile, 3-column grid on desktop */}
        <ul className="-mx-4 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:pb-0 scrollbar-none [&::-webkit-scrollbar]:hidden">
          {TESTIMONIALS.map((t, i) => (
            <li
              key={i}
              className="w-[85%] shrink-0 snap-center sm:w-[60%] md:w-auto"
            >
              <figure className="flex h-full flex-col rounded-2xl bg-white p-7 shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8">
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-slate-700 sm:text-base">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-4 border-t border-slate-100 pt-6">
                  <Avatar name={t.name} photo={t.photo} />
                  <div>
                    <p className="font-semibold" style={{ color: NAVY }}>
                      {t.name}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
