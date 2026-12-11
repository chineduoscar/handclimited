"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/* ---------- Edit these ---------- */
const BRAND = {
  name: "H&C Limited",
  logoSrc: "/logo.png",
  phone: "+234 (0) 80 3779 9514",
  phoneHref: "tel:+2348037799514",
  email: "director@handclimited.com",
  location: "Rumuomasi, Port Harcourt",
  address:
    "1 Airport Estate Road, By Lord Emmanuel Drive, Rumuomasi, Port Harcourt",
  hours: "8.00 AM - 5.00 PM",
  facebook: "https://www.facebook.com/Handclimited",
};

const NAVY = "#013486"; // brand blue (main colour)
const NAVY_DEEP = "#012560"; // darker shade for the top bar
const ACCENT = "#00a9d8"; // cyan: used only for tiny details

// Each item is a real page now
const NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

const SOCIALS = [
  {
    label: "Facebook",
    href: BRAND.facebook,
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

// Open real external links in a new tab
const externalProps = (href) =>
  href.startsWith("http")
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

/* ---------- Icons ---------- */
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

const PhoneIcon = ({ className }) => (
  <Icon className={className}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  </Icon>
);

const MailIcon = ({ className }) => (
  <Icon className={className}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </Icon>
);

const PinIcon = ({ className }) => (
  <Icon className={className}>
    <path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </Icon>
);

const ClockIcon = ({ className }) => (
  <Icon className={className}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </Icon>
);

/* ---------- Logo ---------- */
function Logo({ onClick }) {
  const [imgOk, setImgOk] = useState(Boolean(BRAND.logoSrc));
  return (
    <Link
      href="/"
      onClick={onClick}
      className="flex items-center gap-3 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
      style={{ "--tw-ring-color": NAVY }}
      aria-label={`${BRAND.name} home`}
    >
      {imgOk ? (
        <Image
          src={BRAND.logoSrc}
          alt=""
          className="h-8 w-auto max-w-14 object-contain"
          width={56}
          height={32}
          onError={() => setImgOk(false)}
        />
      ) : (
        <span
          className="flex h-10 w-10 items-center justify-center rounded-md text-sm font-bold text-white"
          style={{ backgroundColor: NAVY }}
        >
          HC
        </span>
      )}
      <span
        className="text-lg font-bold tracking-tight sm:text-[22px]"
        style={{ color: NAVY }}
      >
        {BRAND.name}
      </span>
    </Link>
  );
}

/* ---------- Header ---------- */
export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // "/" only matches exactly; other links also match their sub-pages (e.g. /services/electrical)
  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const closeMenu = () => setOpen(false);

  return (
    <>
      {/* Top bar: deep navy, scrolls away with the page */}
      <div
        className="hidden text-white md:block"
        style={{ backgroundColor: NAVY_DEEP }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 text-[13px] sm:px-6 lg:px-8">
          <div className="flex items-center divide-x divide-white/15">
            <Link
              href={`mailto:${BRAND.email}`}
              className="flex items-center gap-2 py-2.5 pr-4 text-white/85 transition hover:text-white"
            >
              <MailIcon className="h-3.5 w-3.5" /> {BRAND.email}
            </Link>
            <span className="hidden items-center gap-2 px-4 text-white/85 lg:flex">
              <PinIcon className="h-3.5 w-3.5" /> {BRAND.location}
            </span>
            <span className="hidden items-center gap-2 px-4 text-white/85 xl:flex">
              <ClockIcon className="h-3.5 w-3.5" /> {BRAND.hours}
            </span>
          </div>
          <div className="flex items-center">
            {SOCIALS.map((s) => (
              <Link
                key={s.label}
                href={s.href}
                aria-label={s.label}
                {...externalProps(s.href)}
                className="p-2.5 text-white/75 transition hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Icon className="h-3.5 w-3.5" fill={s.fill}>
                  {s.icon}
                </Icon>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Main bar: white, sticks to the top */}
      <header
        className={`sticky top-0 z-50 border-b bg-white transition-shadow ${
          scrolled
            ? "border-slate-200 shadow-[0_8px_24px_-12px_rgba(1,52,134,0.35)]"
            : "border-slate-200"
        }`}
        style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
          <Logo onClick={closeMenu} />

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {NAV.map((item) => {
              const current = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  className={`group relative px-4 py-2 text-[15px] font-semibold transition-colors ${
                    current ? "" : "text-slate-600 hover:text-slate-900"
                  }`}
                  style={current ? { color: NAVY } : undefined}
                >
                  {item.label}
                  {/* Navy underline sitting on the header border, with a short cyan tip */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-4 -bottom-5.25 h-0.75 origin-left transition-transform duration-200 group-hover:scale-x-100 ${
                      current ? "scale-x-100" : "scale-x-0"
                    }`}
                    style={{ backgroundColor: NAVY }}
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-5.25 left-4 h-0.75 w-4 transition-opacity ${
                      current ? "opacity-100" : "opacity-0"
                    }`}
                    style={{ backgroundColor: ACCENT }}
                  />
                </Link>
              );
            })}

            <Link
              href={BRAND.phoneHref}
              className="ml-6 inline-flex items-center gap-3 rounded-md py-2 pl-3 pr-5 text-white shadow-sm transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
              style={{ backgroundColor: NAVY, "--tw-ring-color": NAVY }}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded bg-white/10">
                <PhoneIcon className="h-4 w-4" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-[11px] font-medium text-white/70">
                  Call us
                </span>
                <span className="text-sm font-semibold">{BRAND.phone}</span>
              </span>
            </Link>
          </nav>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href={BRAND.phoneHref}
              aria-label={`Call ${BRAND.phone}`}
              className="rounded-md p-2.5 text-white sm:hidden"
              style={{ backgroundColor: NAVY }}
            >
              <PhoneIcon className="h-5 w-5" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 hover:bg-slate-50 focus:outline-none focus-visible:ring-2"
              style={{ color: NAVY, "--tw-ring-color": NAVY }}
            >
              <Icon className="h-6 w-6">
                {open ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </Icon>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div
            id="mobile-menu"
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-slate-100 bg-white lg:hidden"
          >
            <nav
              className="mx-auto max-w-7xl px-4 pb-6 pt-2 sm:px-6"
              aria-label="Mobile"
            >
              <div className="divide-y divide-slate-100">
                {NAV.map((item) => {
                  const current = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={current ? "page" : undefined}
                      className={`flex items-center justify-between border-l-[3px] py-3.5 pl-3 text-[17px] font-semibold ${
                        current
                          ? "border-current"
                          : "border-transparent text-slate-700"
                      }`}
                      style={current ? { color: NAVY } : undefined}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              <Link
                href={BRAND.phoneHref}
                className="mt-5 flex items-center justify-center gap-2 rounded-md px-5 py-3.5 font-semibold text-white"
                style={{ backgroundColor: NAVY }}
              >
                <PhoneIcon /> Call {BRAND.phone}
              </Link>

              <div className="mt-5 space-y-1 text-center text-sm text-slate-500">
                <p>{BRAND.email}</p>
                <p>
                  {BRAND.location} · {BRAND.hours}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-center gap-2">
                {SOCIALS.map((s) => (
                  <Link
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    {...externalProps(s.href)}
                    className="flex h-10 w-10 items-center justify-center rounded-md text-white transition hover:brightness-110"
                    style={{ backgroundColor: NAVY }}
                  >
                    <Icon className="h-4.5 w-4.5" fill={s.fill}>
                      {s.icon}
                    </Icon>
                  </Link>
                ))}
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
