"use client";
import { useState, useSyncExternalStore } from "react";
import Image from "next/image";

const NAVY = "#013486";

const BRAND = {
  name: "H & C Limited",
  logoSrc: "/logo.png",
  about:
    "If you choose the Unico System® or any of our services, we are ready to help you with step-by-step advice, from project realisation through to commissioning and beyond.",
  phone: "+234 (0) 80 3779 9514",
  phoneHref: "tel:+2348037799514",
  email: "director@handclimited.com",
  location: "Rivers, Nigeria",
  hours: "Monday - Friday: 8:00 AM - 5:00 PM",
  hoursNote: "For emergencies, call us or use the contact form.",
};

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const SOCIALS = [
  {
    label: "Facebook",
    href: "https://facebook.com/HandCNigLtd",
    fill: true,
    icon: (
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
    ),
  },
  {
    label: "X",
    href: "#",
    fill: true,
    icon: (
      <path d="M17.8 3h3L14.2 10.5 22 21h-6.1l-4.8-6.3L5.6 21h-3l7-8.1L2 3h6.2l4.3 5.8L17.8 3zm-1 16.2h1.7L7.3 4.7H5.5l11.3 14.5z" />
    ),
  },
  {
    label: "Instagram",
    href: "#",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    fill: true,
    icon: (
      <path d="M4.5 9h3.9v11H4.5V9zM6.4 3.5a2.2 2.2 0 110 4.4 2.2 2.2 0 010-4.4zM10.8 9h3.7v1.5h.1c.5-1 1.8-1.8 3.7-1.8 3.9 0 4.6 2.5 4.6 5.9V20h-3.9v-4.8c0-1.2 0-2.7-1.7-2.7s-1.9 1.3-1.9 2.6V20h-3.9V9z" />
    ),
  },
];

const Icon = ({ children, className = "h-4 w-4", fill = false }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    aria-hidden="true"
    fill={fill ? "currentColor" : "none"}
    stroke={fill ? "none" : "currentColor"}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

function Logo() {
  const [imgOk, setImgOk] = useState(Boolean(BRAND.logoSrc));
  return (
    <a
      href="#home"
      className="inline-flex items-center gap-3"
      aria-label={`${BRAND.name} home`}
    >
      {imgOk ? (
        <span className="rounded-lg">
          <Image
            width={48}
            height={48}
            src={BRAND.logoSrc}
            alt=""
            className="h-8 w-auto max-w-13 object-contain"
            onError={() => setImgOk(false)}
          />
        </span>
      ) : (
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-sm font-bold text-[#013486]">
          HC
        </span>
      )}
      <span className="text-xl font-bold tracking-tight text-white">
        {BRAND.name}
      </span>
    </a>
  );
}

const Heading = ({ children }) => (
  <h3 className="text-base font-semibold text-white">
    {children}
    <span
      className="mt-2 block h-0.5 w-8 rounded-full"
      style={{ backgroundColor: NAVY }}
    />
  </h3>
);

const linkCls =
  "text-sm text-white/70 transition hover:text-white focus:outline-none focus-visible:text-white focus-visible:underline";

// Current year without setState-in-effect: the server renders 2026, the browser shows the real year
const noopSubscribe = () => () => {};
const getYear = () => new Date().getFullYear();
const getServerYear = () => 2026;

export default function Footer() {
  const year = useSyncExternalStore(noopSubscribe, getYear, getServerYear);

  return (
    <footer className="text-white" style={{ backgroundColor: NAVY }}>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.5fr_0.8fr_1.2fr] lg:gap-12 lg:px-8 lg:py-14">
        {/* About */}
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
            {BRAND.about}
          </p>
          <div className="mt-5 flex items-center gap-2">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-[#00a9d8] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Icon fill={s.fill}>{s.icon}</Icon>
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <nav aria-label="Footer">
          <Heading>Quick Links</Heading>
          <ul className="mt-5 space-y-2.5">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={linkCls}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <Heading>Get in Touch</Heading>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            <li className="flex gap-3">
              <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#00a9d8]">
                <path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </Icon>
              {BRAND.location}
            </li>
            <li>
              <a
                href={BRAND.phoneHref}
                className="flex gap-3 transition hover:text-white"
              >
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#00a9d8]">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                </Icon>
                {BRAND.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${BRAND.email}`}
                className="flex gap-3 break-all transition hover:text-white"
              >
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#00a9d8]">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
                </Icon>
                {BRAND.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#00a9d8]">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </Icon>
              <span>
                {BRAND.hours}
                <span className="mt-1 block text-xs text-white/50">
                  {BRAND.hoursNote}
                </span>
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 bg-black/20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 text-center text-[13px] text-white/60 sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p>
            © {year} {BRAND.name}. All rights reserved.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-1.5 text-white/80 transition hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Back to top
            <Icon className="h-3.5 w-3.5">
              <path d="M12 19V5M6 11l6-6 6 6" />
            </Icon>
          </a>
        </div>
      </div>
    </footer>
  );
}
