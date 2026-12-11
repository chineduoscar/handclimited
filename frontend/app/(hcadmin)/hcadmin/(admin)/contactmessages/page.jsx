"use client";

import { useState } from "react";

const SUBJECTS = {
  project: "New project enquiry",
  hvac: "HVAC and air conditioning",
  electrical: "Electrical engineering",
  telecom: "Telecommunication",
  support: "Technical support",
  other: "Other",
};

const messages = [];

function formatDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Date unavailable"
    : date.toLocaleString("en", { dateStyle: "medium", timeStyle: "short" });
}

export default function ContactMessagesPage() {
  const [selectedId, setSelectedId] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const query = search.trim().toLowerCase();
  const list = messages.filter(
    (m) =>
      (filter === "all" || m.status === filter) &&
      (!query ||
        [m.name, m.email, m.company, m.message]
          .filter(Boolean)
          .some((v) => v.toLowerCase().includes(query))),
  );
  const selected = list.find((m) => m.id === selectedId) || list[0];
  const subject = (m) => SUBJECTS[m.subject] || m.subject;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-[#013486]">Contact messages</h1>
        <p className="mt-1 text-sm text-slate-500">
          See all contact messages sent from your website.
        </p>
      </div>

      <section className="grid min-h-120 rounded-lg border border-slate-200 bg-white lg:grid-cols-[340px_minmax(0,1fr)]">
        <div className="border-b border-slate-200 lg:border-b-0 lg:border-r">
          <div className="space-y-3 border-b border-slate-200 p-4">
            <input
              className="h-10 w-full rounded-md border border-slate-300 px-3 text-sm outline-none focus:border-[#013486]"
              aria-label="Search messages"
              placeholder="Search messages"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <div className="flex gap-4">
              {["all", "unread", "read"].map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setFilter(value)}
                  className={`border-b-2 pb-1 text-sm capitalize ${
                    filter === value
                      ? "border-[#013486] font-semibold text-[#013486]"
                      : "border-transparent text-slate-500"
                  }`}
                >
                  {value}
                </button>
              ))}
            </div>
          </div>

          {list.length === 0 && (
            <p className="px-4 py-12 text-center text-sm text-slate-500">
              {messages.length === 0 ? "No messages yet" : "Nothing found"}
            </p>
          )}
          {list.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedId(m.id)}
              className={`block w-full border-b border-slate-100 px-4 py-3 text-left hover:bg-slate-50 ${
                selected?.id === m.id ? "bg-slate-100" : ""
              }`}
            >
              <span
                className={`block truncate text-sm text-slate-900 ${
                  m.status !== "read" ? "font-bold" : ""
                }`}
              >
                {m.name}
              </span>
              <span className="block truncate text-sm text-slate-600">
                {subject(m)}
              </span>
              <span className="block text-xs text-slate-400">
                {formatDate(m.createdAt)}
              </span>
            </button>
          ))}
        </div>

        <div className="p-6">
          {selected ? (
            <>
              <h2 className="text-lg font-bold text-slate-900">
                {subject(selected)}
              </h2>
              <p className="mt-2 text-sm text-slate-700">
                From {selected.name}
                {selected.company && `, ${selected.company}`}
              </p>
              <p className="break-all text-sm text-slate-500">
                {selected.email}
                {selected.phone && ` · ${selected.phone}`}
              </p>
              <p className="text-xs text-slate-400">
                {formatDate(selected.createdAt)}
              </p>
              <p className="my-5 whitespace-pre-wrap border-t border-slate-200 pt-5 text-sm leading-7 text-slate-700">
                {selected.message}
              </p>
              <a
                className="inline-block rounded-md bg-[#013486] px-4 py-2 text-sm font-semibold text-white hover:brightness-125"
                href={`mailto:${selected.email}?subject=${encodeURIComponent(
                  `Re: ${subject(selected)}`,
                )}`}
              >
                Reply by email
              </a>
            </>
          ) : (
            <p className="py-20 text-center text-sm text-slate-400">
              Select a message to read it.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
