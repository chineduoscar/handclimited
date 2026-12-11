"use client";
import Image from "next/image";
import Link from "next/link";
import designImg from "../../assets/design.png";
import installImg from "../../assets/hvacInstallation.png";
import pmImg from "../../assets/slide3.png";

const NAVY = "#013486";

const SERVICES = [
  {
    title: "Design",
    icon: "M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4",
    image: designImg,
    alt: "Design of a commercial building",
    text: "We study your building and make a good plan that fits your budget.",
  },
  {
    title: "Installation",
    icon: "M14.7 6.3a5 5 0 0 0-6.4 6.4L2 19l3 3 6.3-6.3a5 5 0 0 0 6.4-6.4L14 13l-3-3 3.7-3.7z",
    image: installImg,
    alt: "Engineers installing an air conditioning unit",
    text: "We safely install electrical, telecom and air conditioning systems.",
  },
  {
    title: "Project Management",
    icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2M9 14l2 2 4-4",
    image: pmImg,
    alt: "Project team on site",
    text: "We manage your project from start to finish, on time and on budget.",
  },
];

const Icon = ({ d }) => (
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
    <path d={d} />
  </svg>
);

export default function Services() {
  return (
    <section id="services" className="scroll-mt-20 bg-gray-50 py-12 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center">
          <h2
            className="text-2xl font-bold tracking-tight sm:text-3xl"
            style={{ color: NAVY }}
          >
            Our Various Services
          </h2>
          <div className="relative mx-auto mt-3 h-px w-40 bg-gray-200">
            <span
              className="absolute left-1/2 top-0 h-0.5 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{ backgroundColor: NAVY }}
            />
          </div>
          <p className="mt-3 text-sm text-gray-500 sm:text-base">
            We are the market leader in the electrical and mechanical industry.
          </p>
        </div>

        {/* Service items */}
        <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {SERVICES.map((s) => (
            <article key={s.title} className="group text-center">
              <div className="relative mx-auto w-full max-w-[18rem]">
                <div className="relative aspect-square overflow-hidden rounded-full border-4 border-[#013486] shadow-md">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    quality={75}
                    sizes="(min-width: 768px) 33vw, 288px"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>

                <span
                  className="absolute -bottom-5 left-1/2 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border-4 border-gray-50 text-white shadow"
                  style={{ backgroundColor: NAVY }}
                >
                  <Icon d={s.icon} />
                </span>
              </div>

              <h3 className="mt-8 text-lg font-bold" style={{ color: NAVY }}>
                {s.title}
              </h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-gray-600">
                {s.text}
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-block rounded-full border border-[#013486] px-5 py-2 text-sm font-semibold text-[#013486] transition hover:bg-[#013486] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#013486] focus-visible:ring-offset-2"
              >
                Get in Touch
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
