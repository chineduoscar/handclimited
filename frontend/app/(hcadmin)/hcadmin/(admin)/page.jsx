"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAdminUser } from "../../../../lib/admin-auth-context";
import { apiRequest } from "../../../../lib/api";

const card = "rounded-lg border border-slate-200 bg-white";

function formatDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Date unavailable"
    : date.toLocaleDateString("en", { dateStyle: "medium" });
}

export default function AdminDashboard() {
  const admin = useAdminUser();
  const [analytics, setAnalytics] = useState(null);
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    Promise.all([apiRequest("/analytics"), apiRequest("/contacts")])
      .then(([analyticsResult, messagesResult]) => {
        if (!active) return;
        setAnalytics(analyticsResult.data);
        setMessages(messagesResult.data.slice(0, 5));
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError.message || "Unable to load dashboard data.");
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const stats = [
    {
      label: "Contact messages",
      value: analytics?.contactMessages,
      href: "/hcadmin/contactmessages",
    },
    {
      label: "Unread messages",
      value: analytics?.unreadMessages,
      href: "/hcadmin/contactmessages",
    },
    ...(admin?.role === "superadmin"
      ? [
          {
            label: "Team accounts",
            value: analytics?.teamAccounts,
            href: "/hcadmin/usermanagement",
          },
        ]
      : []),
  ];

  const shortcuts = [
    { label: "Read messages", href: "/hcadmin/contactmessages" },
    ...(admin?.role === "superadmin"
      ? [{ label: "Manage users", href: "/hcadmin/usermanagement" }]
      : []),
    {
      label: "Staff attendance (coming soon)",
      href: "/hcadmin/staffattendance",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#013486]">Welcome back</h1>
        <p className="mt-1 text-sm text-slate-500">
          Here is what is happening on your website.
        </p>
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className={`${card} p-5 hover:border-[#013486]`}
          >
            <p className="text-sm text-slate-500">{stat.label}</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">
              {stat.value ?? "—"}
            </p>
          </Link>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <div className={card}>
          <h2 className="border-b border-slate-200 px-5 py-4 font-semibold text-slate-800">
            Recent messages
          </h2>
          {messages.length > 0 ? (
            <ul className="divide-y divide-slate-100">
              {messages.map((message) => (
                <li key={message.id}>
                  <Link
                    href="/hcadmin/contactmessages"
                    className="flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-slate-50"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-slate-800">
                        {message.full_name}
                      </span>
                      <span className="block truncate text-sm text-slate-500">
                        {message.subject}
                      </span>
                    </span>
                    <span className="shrink-0 text-xs text-slate-400">
                      {formatDate(message.created_at)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-5 py-12 text-center text-sm text-slate-500">
              {error ? "Dashboard data could not be loaded." : "No messages yet."}
            </p>
          )}
        </div>

        <div className={`${card} self-start`}>
          <h2 className="border-b border-slate-200 px-5 py-4 font-semibold text-slate-800">
            Shortcuts
          </h2>
          <ul className="divide-y divide-slate-100">
            {shortcuts.map((shortcut) => (
              <li key={shortcut.href}>
                <Link
                  href={shortcut.href}
                  className="block px-5 py-3.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-[#013486]"
                >
                  {shortcut.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
