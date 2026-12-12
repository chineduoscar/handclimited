"use client";

import { useEffect, useState } from "react";
import ConfirmDeleteModal from "../../../components/ConfirmDeleteModal";
import { useAdminUser } from "../../../../../lib/admin-auth-context";
import { apiRequest } from "../../../../../lib/api";

const SUBJECTS = {
  project: "New project enquiry",
  hvac: "HVAC and air conditioning",
  electrical: "Electrical engineering",
  telecom: "Telecommunication",
  support: "Technical support",
  other: "Other",
};

function formatDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Date unavailable"
    : date.toLocaleString("en", { dateStyle: "medium", timeStyle: "short" });
}

export default function ContactMessagesPage() {
  const currentUser = useAdminUser();
  const [messages, setMessages] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [confirmError, setConfirmError] = useState("");
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let active = true;

    apiRequest("/contacts")
      .then(({ data }) => {
        if (active) setMessages(data);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message || "Unable to load messages.");
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const query = search.trim().toLowerCase();
  const list = messages.filter(
    (m) =>
      (filter === "all" ||
        (filter === "read" ? m.is_read : !m.is_read)) &&
      (!query ||
        [m.full_name, m.email, m.company, m.message]
          .filter(Boolean)
          .some((v) => v.toLowerCase().includes(query))),
  );
  const selected =
    list.find((m) => String(m.id) === selectedId) || list[0];
  const subject = (m) => SUBJECTS[m.subject] || m.subject;

  async function deleteSelectedMessage() {
    if (!selected) return;

    setIsDeleting(true);
    setConfirmError("");
    setNotice("");
    try {
      await apiRequest(`/contacts/${selected.id}`, { method: "DELETE" });
      setMessages((items) => items.filter((item) => item.id !== selected.id));
      setSelectedId("");
      setIsDeleteModalOpen(false);
      setNotice("Message deleted.");
    } catch (requestError) {
      setConfirmError(
        requestError.message || "Unable to delete the message.",
      );
    } finally {
      setIsDeleting(false);
    }
  }

  async function openMessage(message) {
    setSelectedId(String(message.id));
    if (message.is_read) return;

    try {
      const { data } = await apiRequest(`/contacts/${message.id}`);
      setMessages((items) =>
        items.map((item) => (item.id === data.id ? data : item)),
      );
    } catch (requestError) {
      setError(requestError.message || "Unable to open the message.");
    }
  }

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

          {isLoading && (
            <p className="px-4 py-12 text-center text-sm text-slate-500">
              Loading messages…
            </p>
          )}
          {!isLoading && list.length === 0 && (
            <p className="px-4 py-12 text-center text-sm text-slate-500">
              {messages.length === 0 ? "No messages yet" : "Nothing found"}
            </p>
          )}
          {list.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => openMessage(m)}
              className={`block w-full border-b border-slate-100 px-4 py-3 text-left hover:bg-slate-50 ${
                selected?.id === m.id ? "bg-slate-100" : ""
              }`}
            >
              <span
                className={`block truncate text-sm text-slate-900 ${
                  !m.is_read ? "font-bold" : ""
                }`}
              >
                {m.full_name}
              </span>
              <span className="block truncate text-sm text-slate-600">
                {subject(m)}
              </span>
              <span className="block text-xs text-slate-400">
                {formatDate(m.created_at)}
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
                From {selected.full_name}
                {selected.company && `, ${selected.company}`}
              </p>
              <p className="break-all text-sm text-slate-500">
                {selected.email}
                {selected.phone && ` · ${selected.phone}`}
              </p>
              <p className="text-xs text-slate-400">
                {formatDate(selected.created_at)}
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
              {currentUser?.role === "superadmin" && (
                <button
                  type="button"
                  className="ml-3 rounded-md border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50"
                  onClick={() => {
                    setConfirmError("");
                    setIsDeleteModalOpen(true);
                  }}
                >
                  Delete message
                </button>
              )}
            </>
          ) : (
            <p className="py-20 text-center text-sm text-slate-400">
              Select a message to read it.
            </p>
          )}
        </div>
      </section>
      {(error || notice) && (
        <p
          role={error ? "alert" : "status"}
          className={`text-sm ${error ? "text-red-700" : "text-green-700"}`}
        >
          {error || notice}
        </p>
      )}
      <ConfirmDeleteModal
        isOpen={isDeleteModalOpen}
        title="Delete contact message?"
        description={
          selected
            ? `This will permanently delete the message from ${selected.full_name}.`
            : "This will permanently delete this contact message."
        }
        error={confirmError}
        isBusy={isDeleting}
        onCancel={() => setIsDeleteModalOpen(false)}
        onConfirm={deleteSelectedMessage}
      />
    </div>
  );
}
