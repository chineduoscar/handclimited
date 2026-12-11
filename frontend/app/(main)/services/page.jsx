import Image from "next/image";
import Link from "next/link";
import designImg from "../../assets/design.png";
import installImg from "../../assets/hvacInstallation.png";
import pmImg from "../../assets/slide3.png";

const NAVY = "#013486";

const DETAILS = [
  {
    title: "Design",
    image: designImg,
    paragraphs: [
      "We start by studying your site, the size of the building and how it will be used. Then we make a plan that fits your budget, saves time and keeps quality high.",
      "Our engineers check each plan, share ideas and look for ways to save cost. We use modern software for lighting plans, building models (BIM), energy checks and electrical calculations.",
    ],
  },
  {
    title: "Installation",
    image: installImg,
    paragraphs: [
      "We install quality electrical systems for jobs of all sizes. We use modern technology and give good service.",
      "We work to finish on time and within budget. We also help you choose the right technology so your building works better and uses less energy.",
    ],
  },
  {
    title: "Project Management",
    image: pmImg,
    paragraphs: [
      "We work with you from the start of your project to the end. We take the lead to help everything run smoothly.",
      "We work closely with contractors, construction managers and owners to solve problems. When plans change, we respond quickly.",
    ],
  },
];

export default function ServicesPage() {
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
            Our services
          </p>
          <h1 className="max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">
            What we do for you
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/75 sm:text-lg">
            We design, install and manage engineering projects.
          </p>
        </div>
      </section>

      {DETAILS.map((d, i) => (
        <section key={d.title} className={i % 2 ? "bg-slate-50" : "bg-white"}>
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:px-8">
            <Image
              src={d.image}
              alt={d.title}
              sizes="(min-width: 1024px) 512px, 100vw"
              className={`mx-auto aspect-4/3 w-full max-w-lg rounded-2xl object-cover shadow-lg ${
                i % 2 ? "lg:order-last" : ""
              }`}
            />
            <div>
              <h2
                className="text-2xl font-bold sm:text-3xl"
                style={{ color: NAVY }}
              >
                {d.title}
              </h2>
              <div
                className="mt-3 h-1 w-14 rounded-full"
                style={{ backgroundColor: NAVY }}
              />
              {d.paragraphs.map((p) => (
                <p
                  key={p}
                  className="mt-4 text-[15px] leading-7 text-slate-600"
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="px-4 py-14 text-center text-white bg-slate-50">
        <h2 className="text-2xl font-bold text-slate-900">
          Have a project for us?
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
