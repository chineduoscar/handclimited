import Image from "next/image";
import Link from "next/link";
import teamImg from "../../assets/slide3.png";

const NAVY = "#013486";

const PURPOSE = [
  {
    title: "Our Mission",
    text: "To be the preeminent provider of superior comfort solutions in residential and commercial environments by consistently improving the quality of our services; to add value for clients through innovation, foresight, professional integrity, exceptional workmanship and aggressive performance; and to serve with character and purpose.",
  },
  {
    title: "Our Vision",
    text: "To install HVAC solutions in every building in Nigeria, and beyond, by applying highly innovative technology and eco-friendly materials at affordable cost.",
  },
];

const Eyebrow = ({ children }) => (
  <p
    className="text-xs font-bold uppercase tracking-[0.22em]"
    style={{ color: NAVY }}
  >
    {children}
  </p>
);

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Page intro, same style as the contact page */}
      <section
        className="text-white"
        style={{
          background:
            "linear-gradient(110deg, #012560 0%, #013486 68%, #0759a9 100%)",
        }}
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-white/70">
            About us
          </p>
          <h1 className="max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">
            Exploring today for tomorrow
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/75 sm:text-lg">
            Electrical, mechanical and air conditioning engineering for
            buildings and the oil and gas industry.
          </p>
        </div>
      </section>

      {/* Who we are */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:px-8 lg:py-20">
        <div>
          <Eyebrow>Our company</Eyebrow>
          <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
            Who We Are
          </h2>
          <div className="mt-5 space-y-4 text-[15px] leading-7 text-slate-600">
            <p>
              H and C Nigeria Limited is a private limited liability company
              incorporated in Nigeria in 1995 under the Companies and Allied
              Matters Act of 1990. We are experts in the design, installation
              and maintenance of electrical, electronics and telecommunication
              projects, and of mechanical, air conditioning and ventilation
              systems in buildings and for the oil and gas industry.
            </p>
            <p>
              H and C Limited also represents several successful and reputable
              manufacturers of central air conditioning systems in the West
              African sub-region.
            </p>
            <p>
              We are committed to maintaining an enviable reputation in the
              engineering industry. To meet this objective, we employ seasoned
              engineers who are members of various professional organizations
              and who reflect the latest advances in technology in our designs
              and installations.
            </p>
            <p>
              We intend to become a world-class engineering company as we
              receive encouragement and opportunity from reliable clients such
              as you.
            </p>
          </div>
        </div>

        <Image
          src={teamImg}
          alt="H & C team on site"
          sizes="(min-width: 1024px) 512px, 100vw"
          className="mx-auto aspect-4/3 w-full max-w-lg rounded-2xl object-cover shadow-lg"
        />
      </section>

      {/* Mission and vision */}
      <section className="bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          {PURPOSE.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl p-7 text-white shadow-lg sm:p-9"
              style={{ backgroundColor: NAVY }}
            >
              <h2 className="text-2xl font-bold">{item.title}</h2>
              <div className="mt-3 h-1 w-14 rounded-full bg-white" />
              <p className="mt-5 text-[15px] leading-7 text-white/80">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section className="px-4 py-14 text-center">
        <h2 className="text-2xl font-bold text-slate-900">
          Have a project in mind?
        </h2>
        <Link
          href="/contact"
          className="mt-6 inline-block rounded-lg px-6 py-3 text-sm font-bold text-white transition hover:brightness-125 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#013486] focus-visible:ring-offset-2"
          style={{ backgroundColor: NAVY }}
        >
          Contact Us
        </Link>
      </section>
    </div>
  );
}
