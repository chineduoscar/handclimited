"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { apiRequest, saveAuthToken } from "../../../../lib/api";

const NAVY = "#013486";
const CYAN = "#00a9d8";

function BrandMark() {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-sm font-extrabold tracking-tight text-[#013486] shadow-lg shadow-black/10">
        H&amp;C
      </span>
      <span className="text-sm font-bold tracking-wide text-white">
        H &amp; C LIMITED
      </span>
    </div>
  );
}

function LockIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
    </svg>
  );
}

function EyeIcon({ visible }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {visible ? (
        <>
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
          <circle cx="12" cy="12" r="3" />
        </>
      ) : (
        <>
          <path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8" />
          <path d="M9.9 5.2A10.7 10.7 0 0 1 12 5c6.5 0 10 7 10 7a15.7 15.7 0 0 1-3.1 3.9M6.2 6.2C3.5 8 2 12 2 12s3.5 7 10 7c1.3 0 2.5-.3 3.5-.7" />
        </>
      )}
    </svg>
  );
}

export default function AuthPage({ mode }) {
  const router = useRouter();
  const isRegister = mode === "register";
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [notice, setNotice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);

    if (isRegister && form.get("password") !== form.get("confirmPassword")) {
      setNotice("Your passwords do not match. Please check and try again.");
      return;
    }

    setIsSubmitting(true);
    setNotice("");

    try {
      if (isRegister) {
        const result = await apiRequest("/auth/register", {
          method: "POST",
          body: {
            fullName: form.get("name"),
            email: form.get("email"),
            password: form.get("password"),
          },
        });
        saveAuthToken(result.token);
        router.push("/hcadmin/pending-approval");
        return;
      }

      const result = await apiRequest("/auth/login", {
        method: "POST",
        body: {
          email: form.get("email"),
          password: form.get("password"),
        },
      });
      saveAuthToken(result.token);
      router.push(
        result.user.role === "user" ? "/hcadmin/pending-approval" : "/hcadmin",
      );
    } catch (requestError) {
      setNotice(requestError.message || "Unable to complete your request.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleRecovery() {
    setNotice(
      "Password recovery is not available yet. Please contact an administrator.",
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f2f5fa] px-4 py-8 sm:px-6 sm:py-12">
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -left-32 -top-40 h-96 w-96 rounded-full bg-[#013486]/4 blur-3xl" />
        <div className="absolute -bottom-48 -right-32 h-128 w-lg rounded-full bg-[#00a9d8]/[0.07] blur-3xl" />
      </div>

      <section className="relative grid w-full max-w-250 overflow-hidden rounded-3xl border border-white bg-white shadow-[0_30px_90px_-40px_rgba(15,35,75,0.4)] lg:min-h-162.5 lg:grid-cols-[0.86fr_1.14fr]">
        <aside
          className="relative flex min-h-47.5 flex-col justify-between overflow-hidden px-6 py-6 text-white sm:px-9 sm:py-8 lg:min-h-full lg:px-11 lg:py-10"
          style={{
            background:
              "linear-gradient(145deg, #012560 0%, #013486 65%, #07529b 100%)",
          }}
        >
          <div
            className="pointer-events-none absolute -right-20 top-24 h-72 w-72 rounded-full border border-white/10"
            aria-hidden="true"
          >
            <div className="absolute inset-7 rounded-full border border-white/10" />
            <div className="absolute inset-14 rounded-full border border-white/10" />
            <div className="absolute inset-24 rounded-full bg-[#00a9d8]/10" />
          </div>
          <div className="relative z-10">
            <BrandMark />
          </div>
          <div className="relative z-10 mt-8 max-w-sm lg:mb-10 lg:mt-auto">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#7ce1fa]">
              H&amp;C Admin Portal
            </p>
            <h1 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">
              {isRegister ? "Create your account" : "Welcome back"}
            </h1>
            <p className="mt-3 hidden max-w-xs text-sm leading-6 text-white/70 sm:block">
              {isRegister
                ? "Set up your portal access to manage your H & C Limited workspace."
                : "Sign in to continue to your H & C Limited administration workspace."}
            </p>
          </div>
          <div className="relative z-10 mt-5 hidden items-center gap-2 text-xs text-white/65 lg:flex">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-[#7ce1fa]">
              <LockIcon />
            </span>
            Secure access to your workspace
          </div>
        </aside>

        <div className="flex items-center justify-center px-5 py-8 sm:px-10 sm:py-10 lg:px-14">
          <div className="w-full max-w-102.5">
            <div className="mb-7">
              <p
                className="text-xs font-bold uppercase tracking-[0.2em]"
                style={{ color: NAVY }}
              >
                {isRegister ? "Get started" : "Admin sign in"}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-[30px]">
                {isRegister ? "Create an account" : "Sign in to your account"}
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                {isRegister
                  ? "Enter your details to set up portal access."
                  : "Enter your details below to access the admin portal."}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {isRegister && (
                <label className="block text-sm font-semibold text-slate-700">
                  Full name
                  <input
                    className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 text-sm font-normal text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[#013486] focus:bg-white focus:ring-4 focus:ring-[#013486]/10"
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder="Your full name"
                    required
                  />
                </label>
              )}

              <label className="block text-sm font-semibold text-slate-700">
                Email address
                <input
                  className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 text-sm font-normal text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[#013486] focus:bg-white focus:ring-4 focus:ring-[#013486]/10"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="name@company.com"
                  required
                />
              </label>

              <label className="block text-sm font-semibold text-slate-700">
                Password
                <span className="relative mt-1.5 block">
                  <input
                    className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 pr-11 text-sm font-normal text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[#013486] focus:bg-white focus:ring-4 focus:ring-[#013486]/10"
                    type={passwordVisible ? "text" : "password"}
                    name="password"
                    autoComplete={
                      isRegister ? "new-password" : "current-password"
                    }
                    placeholder="Enter your password"
                    minLength={8}
                    required
                  />
                  <button
                    className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-lg text-slate-400 transition hover:text-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#013486]"
                    type="button"
                    aria-label={
                      passwordVisible ? "Hide password" : "Show password"
                    }
                    onClick={() => setPasswordVisible((visible) => !visible)}
                  >
                    <EyeIcon visible={passwordVisible} />
                  </button>
                </span>
              </label>

              {isRegister && (
                <label className="block text-sm font-semibold text-slate-700">
                  Confirm password
                  <input
                    className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 text-sm font-normal text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[#013486] focus:bg-white focus:ring-4 focus:ring-[#013486]/10"
                    type={passwordVisible ? "text" : "password"}
                    name="confirmPassword"
                    autoComplete="new-password"
                    placeholder="Re-enter your password"
                    minLength={8}
                    required
                  />
                </label>
              )}

              {!isRegister && (
                <div className="flex items-center justify-between pt-0.5">
                  <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-600">
                    <input
                      className="h-4 w-4 rounded border-slate-300 accent-[#013486] focus:ring-[#013486]"
                      type="checkbox"
                      name="remember"
                    />
                    Remember me
                  </label>
                  <button
                    className="text-xs font-semibold transition hover:underline focus:outline-none focus-visible:underline"
                    style={{ color: NAVY }}
                    type="button"
                    onClick={handleRecovery}
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              {notice && (
                <p
                  className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-3 text-xs leading-5 text-red-800"
                  role="alert"
                >
                  {notice}
                </p>
              )}

              <button
                className={`flex h-12 w-full items-center justify-center rounded-lg px-4 text-sm font-bold text-white shadow-sm transition ${
                  isSubmitting
                    ? "cursor-not-allowed opacity-60"
                    : "cursor-pointer hover:-translate-y-0.5 hover:brightness-110"
                }`}
                style={{ backgroundColor: NAVY }}
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting
                  ? "Please wait..."
                  : isRegister
                    ? "Create account"
                    : "Sign in"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">
              {isRegister ? "Already have an account?" : "New to the portal?"}{" "}
              <Link
                className="font-bold hover:underline focus:outline-none focus-visible:underline"
                href={
                  isRegister ? "/hcadmin/auth/login" : "/hcadmin/auth/register"
                }
                style={{ color: NAVY }}
              >
                {isRegister ? "Sign in" : "Create an account"}
              </Link>
            </p>

            <div className="mt-7 border-t border-slate-100 pt-5 text-center">
              <Link
                className="text-xs font-medium text-slate-400 transition hover:text-slate-600"
                href="/"
              >
                Return to H &amp; C Limited website
              </Link>
            </div>

            <div className="mt-5 flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
              <span style={{ color: CYAN }}>
                <LockIcon />
              </span>
              Private admin access
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
