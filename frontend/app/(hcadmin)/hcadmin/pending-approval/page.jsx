"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  apiRequest,
  clearAuthToken,
  saveAuthToken,
} from "../../../../lib/api";

export default function PendingApprovalPage() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isChecking, setIsChecking] = useState(true);

  const fetchApprovalStatus = useCallback(async () => {
    try {
      const result = await apiRequest("/auth/me");
      if (result.token) saveAuthToken(result.token);
      if (result.user.role !== "user") {
        setMessage("Your account is approved. Opening the dashboard…");
        router.replace("/hcadmin");
      } else {
        setMessage("");
      }
    } catch (requestError) {
      if (requestError.status === 401) {
        clearAuthToken();
        setError("Your session has expired. Sign in to check your approval.");
      } else {
        setError(
          requestError.message || "Unable to check your account status.",
        );
      }
    } finally {
      setIsChecking(false);
    }
  }, [router]);

  useEffect(() => {
    const timer = window.setTimeout(fetchApprovalStatus, 0);
    return () => window.clearTimeout(timer);
  }, [fetchApprovalStatus]);

  function checkApproval() {
    setIsChecking(true);
    setError("");
    fetchApprovalStatus();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f2f5fa] px-4 py-10">
      <section className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-50 text-amber-700">
          <svg
            className="h-7 w-7"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
        </div>
        <h1 className="mt-5 text-2xl font-bold text-[#013486]">
          Approval pending
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          {message ||
            "Your registration was received. An administrator must assign you the admin or superadmin role before you can access the dashboard."}
        </p>
        {error && (
          <p role="alert" className="mt-4 text-sm text-red-700">
            {error}
          </p>
        )}
        {!message && (
          <p className="mt-4 text-sm text-slate-500">
            Refresh this page or check your approval status to continue.
          </p>
        )}
        <button
          type="button"
          onClick={checkApproval}
          disabled={isChecking}
          className="mt-6 inline-flex rounded-lg bg-[#013486] px-5 py-3 text-sm font-bold text-white hover:brightness-110 disabled:opacity-60"
        >
          {isChecking ? "Checking…" : "Refresh approval status"}
        </button>
        <Link
          href="/hcadmin/auth/login"
          className="ml-3 mt-6 inline-flex rounded-lg border border-slate-200 px-5 py-3 text-sm font-bold text-[#013486] hover:bg-slate-50"
        >
          Sign in
        </Link>
      </section>
    </main>
  );
}
