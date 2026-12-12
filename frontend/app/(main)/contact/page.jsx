"use client";

import { useState } from "react";
import { apiRequest } from "../../../lib/api";

const NAVY = "#013486";
const CYAN = "#00a9d8";

const Icon = ({ children, className = "h-5 w-5" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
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

const ArrowIcon = ({ className }) => (
  <Icon className={className}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Icon>
);

const inputClass =
  "mt-2 h-12 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 text-[15px] text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[#013486] focus:bg-white focus:ring-4 focus:ring-[#013486]/10";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [submissionError, setSubmissionError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const nextErrors = {};

    if (!String(form.get("fullName") || "").trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!String(form.get("email") || "").trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(form.get("email")))) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!String(form.get("subject") || "").trim()) {
      nextErrors.subject = "Please select a subject.";
    }
    if (!String(form.get("message") || "").trim()) {
      nextErrors.message = "Please tell us how we can help.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmissionError("");
      setIsSubmitting(true);
      try {
        await apiRequest("/contacts", {
          method: "POST",
          body: {
            fullName: form.get("fullName"),
            email: form.get("email"),
            phone: form.get("phone"),
            company: form.get("company"),
            subject: form.get("subject"),
            message: form.get("message"),
          },
        });
        setSubmitted(true);
        formElement.reset();
      } catch (requestError) {
        setSubmissionError(
          requestError.message ||
            "Unable to send your message. Please try again.",
        );
      } finally {
        setIsSubmitting(false);
      }
    }
  }

  return (
    <div className="bg-white">
      {/* Page intro */}
      <section
        className="relative overflow-hidden text-white"
        style={{
          background:
            "linear-gradient(110deg, #012560 0%, #013486 68%, #0759a9 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 85% 20%, #fff 0, transparent 22%), radial-gradient(circle at 15% 120%, #00a9d8 0, transparent 32%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <p
            className="mb-4 text-xs font-bold uppercase tracking-[0.28em]"
            style={{ color: "#66d8f5" }}
          >
            Contact us
          </p>
          <h1 className="max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">
            Let&apos;s discuss your next project
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/75 sm:text-lg">
            Have a question or need engineering support? Send us a message and
            our team will be glad to assist.
          </p>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-10">
          {/* Contact information */}
          <aside
            className="overflow-hidden rounded-2xl text-white shadow-[0_18px_50px_-20px_rgba(1,52,134,0.45)]"
            style={{ backgroundColor: NAVY }}
          >
            <div className="p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/60">
                Get in touch
              </p>
              <h2 className="mt-3 text-2xl font-bold">H &amp; C Limited</h2>
              <p className="mt-3 text-sm leading-6 text-white/70">
                Engineering solutions delivered with expertise and care across
                West Africa.
              </p>

              <div className="mt-8 space-y-6">
                <a
                  href="tel:+2348037799514"
                  className="group flex gap-4 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10">
                    <PhoneIcon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-medium uppercase tracking-wider text-white/55">
                      Phone
                    </span>
                    <span className="mt-1 block text-sm font-semibold group-hover:text-[#66d8f5]">
                      +234 (0) 80 3779 9514
                    </span>
                  </span>
                </a>

                <a
                  href="mailto:director@handclimited.com"
                  className="group flex gap-4 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10">
                    <MailIcon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-medium uppercase tracking-wider text-white/55">
                      Email
                    </span>
                    <span className="mt-1 block break-all text-sm font-semibold group-hover:text-[#66d8f5]">
                      director@handclimited.com
                    </span>
                  </span>
                </a>

                <div className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10">
                    <PinIcon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-medium uppercase tracking-wider text-white/55">
                      Office
                    </span>
                    <span className="mt-1 block text-sm font-semibold leading-6">
                      1 Airport Estate Road
                      <br />
                      Rumuomasi, Port Harcourt
                    </span>
                  </span>
                </div>

                <div className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10">
                    <ClockIcon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-medium uppercase tracking-wider text-white/55">
                      Business hours
                    </span>
                    <span className="mt-1 block text-sm font-semibold">
                      Monday - Friday
                    </span>
                    <span className="mt-0.5 block text-sm text-white/65">
                      8:00 AM - 5:00 PM
                    </span>
                  </span>
                </div>
              </div>
            </div>
            <div className="h-1.5" style={{ backgroundColor: CYAN }} />
          </aside>

          {/* Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_18px_50px_-28px_rgba(15,23,42,0.35)] sm:p-8 lg:p-10">
            {submitted ? (
              <div className="flex min-h-130 flex-col items-center justify-center text-center">
                <span
                  className="flex h-16 w-16 items-center justify-center rounded-full text-white"
                  style={{ backgroundColor: NAVY }}
                >
                  <Icon className="h-8 w-8">
                    <path d="M20 6L9 17l-5-5" />
                  </Icon>
                </span>
                <h2 className="mt-6 text-2xl font-bold text-slate-900">
                  Thanks for your enquiry
                </h2>
                <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">
                  Your enquiry has been sent. Our team will be in touch as soon
                  as possible.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-7 rounded-lg px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                  style={{ backgroundColor: NAVY }}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <div>
                  <p
                    className="text-xs font-bold uppercase tracking-[0.22em]"
                    style={{ color: NAVY }}
                  >
                    Send a message
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                    How can we help?
                  </h2>
                </div>

                <form className="mt-8" onSubmit={handleSubmit} noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="text-sm font-semibold text-slate-700">
                      Full name <span className="text-red-500">*</span>
                      <input
                        className={inputClass}
                        type="text"
                        name="fullName"
                        placeholder="John Doe"
                        aria-invalid={Boolean(errors.name)}
                        onChange={() =>
                          errors.name && setErrors((v) => ({ ...v, name: "" }))
                        }
                      />
                      {errors.name && (
                        <span className="mt-1.5 block text-xs font-normal text-red-600">
                          {errors.name}
                        </span>
                      )}
                    </label>

                    <label className="text-sm font-semibold text-slate-700">
                      Email address <span className="text-red-500">*</span>
                      <input
                        className={inputClass}
                        type="email"
                        name="email"
                        placeholder="john@example.com"
                        aria-invalid={Boolean(errors.email)}
                        onChange={() =>
                          errors.email &&
                          setErrors((v) => ({ ...v, email: "" }))
                        }
                      />
                      {errors.email && (
                        <span className="mt-1.5 block text-xs font-normal text-red-600">
                          {errors.email}
                        </span>
                      )}
                    </label>

                    <label className="text-sm font-semibold text-slate-700">
                      Phone number
                      <input
                        className={inputClass}
                        type="tel"
                        name="phone"
                        placeholder="+234 ..."
                      />
                    </label>

                    <label className="text-sm font-semibold text-slate-700">
                      Company / organization
                      <input
                        className={inputClass}
                        type="text"
                        name="company"
                        placeholder="Company name"
                      />
                    </label>

                    <label className="text-sm font-semibold text-slate-700 sm:col-span-2">
                      Subject <span className="text-red-500">*</span>
                      <select
                        className={`${inputClass} appearance-none`}
                        name="subject"
                        defaultValue=""
                        aria-invalid={Boolean(errors.subject)}
                        onChange={() =>
                          errors.subject &&
                          setErrors((v) => ({ ...v, subject: "" }))
                        }
                      >
                        <option value="" disabled>
                          Select a subject
                        </option>
                        <option value="project">New project enquiry</option>
                        <option value="hvac">HVAC and air conditioning</option>
                        <option value="electrical">
                          Electrical engineering
                        </option>
                        <option value="telecom">Telecommunication</option>
                        <option value="support">Technical support</option>
                        <option value="other">Other</option>
                      </select>
                      {errors.subject && (
                        <span className="mt-1.5 block text-xs font-normal text-red-600">
                          {errors.subject}
                        </span>
                      )}
                    </label>

                    <label className="text-sm font-semibold text-slate-700 sm:col-span-2">
                      Message <span className="text-red-500">*</span>
                      <textarea
                        className="mt-2 min-h-36 w-full resize-y rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-[15px] font-normal text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[#013486] focus:bg-white focus:ring-4 focus:ring-[#013486]/10"
                        name="message"
                        placeholder="Tell us about your project or question..."
                        aria-invalid={Boolean(errors.message)}
                        onChange={() =>
                          errors.message &&
                          setErrors((v) => ({ ...v, message: "" }))
                        }
                      />
                      {errors.message && (
                        <span className="mt-1.5 block text-xs font-normal text-red-600">
                          {errors.message}
                        </span>
                      )}
                    </label>
                  </div>

                  {submissionError && (
                    <p role="alert" className="mt-4 text-sm text-red-700">
                      {submissionError}
                    </p>
                  )}

                  <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="max-w-xs text-xs leading-5 text-slate-500">
                      By submitting this form, you agree to be contacted about
                      your enquiry.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      aria-busy={isSubmitting}
                      className={`inline-flex h-12 items-center justify-center gap-3 rounded-lg px-6 text-sm font-bold text-white shadow-sm transition ${
                        isSubmitting
                          ? "cursor-not-allowed opacity-60"
                          : "cursor-pointer hover:-translate-y-0.5 hover:brightness-110"
                      }`}
                      style={{ backgroundColor: NAVY }}
                    >
                      {isSubmitting ? "Sending..." : "Send message"}
                      {!isSubmitting && <ArrowIcon className="h-4 w-4" />}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
