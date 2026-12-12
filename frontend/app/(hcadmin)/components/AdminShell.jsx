"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AdminAuthContext } from "../../../lib/admin-auth-context";
import AdminLoading from "./AdminLoading";
import {
  apiRequest,
  clearAuthToken,
  saveAuthToken,
} from "../../../lib/api";

const LOGIN = "/hcadmin/auth/login";

const NAV_ITEMS = [
  {
    label: "Dashboard",
    href: "/hcadmin",
    icon: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  },
  {
    label: "Contact messages",
    href: "/hcadmin/contactmessages",
    icon: "M3 5h18v14H3zM3 7l9 6 9-6",
  },
  {
    label: "Staff attendance",
    href: "/hcadmin/staffattendance",
    icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",
  },
  {
    label: "User management",
    href: "/hcadmin/usermanagement",
    icon: "M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM20 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  },
];

const LOGOUT_ICON =
  "M10 17l5-5-5-5M15 12H3M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6";

function Icon({ d }) {
  return (
    <svg
      className="h-5 w-5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

function Sidebar({ pathname, closeMenu, admin, collapsed = false, logout }) {
  const navItems =
    admin.role === "superadmin"
      ? NAV_ITEMS
      : NAV_ITEMS.filter((item) => item.href !== "/hcadmin/usermanagement");
  const row = `flex h-11 items-center gap-3 text-sm font-medium transition ${
    collapsed ? "justify-center" : "px-5"
  }`;

  return (
    <aside className="flex h-full flex-col bg-[#013486]">
      <Link
        href="/hcadmin"
        onClick={closeMenu}
        aria-label="H & C Limited admin dashboard"
        className="flex h-17 shrink-0 items-center justify-start gap-3 border-b border-white/10 px-3"
      >
        <Image
          src="/logo.png"
          alt=""
          width={48}
          height={48}
          priority
          className="h-9 w-auto max-w-14 object-contain"
        />
        {!collapsed && (
          <span className="text-base font-bold text-white">H & C Limited</span>
        )}
      </Link>

      <nav className="space-y-1 py-4" aria-label="Admin navigation">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              aria-current={active ? "page" : undefined}
              aria-label={item.label}
              title={collapsed ? item.label : undefined}
              className={`${row} border-l-4 ${
                active
                  ? "border-white bg-white/10 text-white"
                  : "border-transparent text-white/75 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon d={item.icon} />
              {!collapsed && item.label}
            </Link>
          );
        })}
      </nav>

      {/* Signed-in admin */}
      <div
        className={`mt-auto flex items-center gap-3 border-t border-white/15 py-4 ${
          collapsed ? "justify-center" : "px-5"
        }`}
        title={`${admin.full_name} (${admin.role})`}
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-[#013486]">
          {admin.full_name.charAt(0).toUpperCase()}
        </span>
        {!collapsed && (
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold text-white">
              {admin.full_name}
            </span>
            <span className="block text-xs capitalize text-white/65">
              {admin.role}
            </span>
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={() => {
          closeMenu();
          logout();
        }}
        aria-label="Log out"
        className={`${row} mb-3 w-full text-white/75 hover:bg-white/10 hover:text-white`}
      >
        <Icon d={LOGOUT_ICON} />
        {!collapsed && "Log out"}
      </button>
    </aside>
  );
}

export default function AdminShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [admin, setAdmin] = useState(null);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  const closeMenu = () => setMenuOpen(false);
  const toggleClass =
    "h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50";

  useEffect(() => {
    let active = true;

    async function verifyAccess() {
      setError("");
      try {
        const result = await apiRequest("/auth/me");
        if (!active) return;

        if (result.token) {
          saveAuthToken(result.token);
        }
        if (result.user.role === "user") {
          router.replace("/hcadmin/pending-approval");
          return;
        }
        setAdmin(result.user);
      } catch (requestError) {
        if (!active) return;
        if (requestError.status === 401) {
          clearAuthToken();
          router.replace(LOGIN);
          return;
        }
        setError(requestError.message || "Unable to verify your access.");
      }
    }

    verifyAccess();
    return () => {
      active = false;
    };
  }, [retry, router]);

  useEffect(() => {
    if (
      admin &&
      pathname.startsWith("/hcadmin/usermanagement") &&
      admin.role !== "superadmin"
    ) {
      router.replace("/hcadmin");
    }
  }, [admin, pathname, router]);

  const logout = () => {
    clearAuthToken();
    router.replace(LOGIN);
  };

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="max-w-md rounded-lg border border-slate-200 bg-white p-6 text-center">
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
          <button
            type="button"
            className="mt-4 rounded-md bg-[#013486] px-4 py-2 text-sm font-semibold text-white"
            onClick={() => setRetry((value) => value + 1)}
          >
            Try again
          </button>
        </div>
      </main>
    );
  }

  if (!admin) {
    return <AdminLoading />;
  }

  return (
    <AdminAuthContext.Provider value={admin}>
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <div
          className={`fixed inset-y-0 left-0 z-40 hidden lg:block ${
            collapsed ? "w-19" : "w-64"
          }`}
        >
          <Sidebar
            pathname={pathname}
            closeMenu={closeMenu}
            collapsed={collapsed}
            admin={admin}
            logout={logout}
          />
        </div>

        {menuOpen && (
          <>
            <button
              type="button"
              className="fixed inset-0 z-40 bg-slate-950/45 lg:hidden"
              aria-label="Close admin menu"
              onClick={closeMenu}
            />
            <div className="fixed inset-y-0 left-0 z-50 w-64 lg:hidden">
              <Sidebar
                pathname={pathname}
                closeMenu={closeMenu}
                admin={admin}
                logout={logout}
              />
            </div>
          </>
        )}

        <div className={collapsed ? "lg:pl-19" : "lg:pl-64"}>
          <header className="sticky top-0 z-30 flex h-17 items-center gap-3 border-b border-slate-200 bg-white px-4 sm:px-7">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className={`${toggleClass} flex lg:hidden`}
              aria-label="Open admin menu"
            >
              <Icon d="M4 6h16M4 12h16M4 18h16" />
            </button>
            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              className={`${toggleClass} hidden lg:flex`}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              <Icon d={collapsed ? "m9 18 6-6-6-6" : "m15 18-6-6 6-6"} />
            </button>
            <p className="font-bold text-slate-800">
              {NAV_ITEMS.find((item) => item.href === pathname)?.label ||
                "Admin portal"}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="ml-auto inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 px-3 text-sm font-medium text-slate-600 hover:bg-slate-50"
              aria-label="Refresh dashboard data and access"
            >
              <Icon d="M20 7v5h-5M4 17v-5h5M5.6 9a7 7 0 0 1 11.6-2L20 12M4 12l2.8 5a7 7 0 0 0 11.6-2" />
              Refresh
            </button>
          </header>
          <main className="mx-auto max-w-360 px-4 py-6 sm:px-7 sm:py-8">
            {children}
          </main>
        </div>
      </div>
    </AdminAuthContext.Provider>
  );
}
