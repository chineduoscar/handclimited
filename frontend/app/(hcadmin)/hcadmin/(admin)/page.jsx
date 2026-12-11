import Link from "next/link";

const STATS = [
  { label: "Contact messages", href: "/hcadmin/contactmessages" },
  { label: "Unread messages", href: "/hcadmin/contactmessages" },
  { label: "Team accounts", href: "/hcadmin/usermanagement" },
];

const LINKS = [
  { label: "Read messages", href: "/hcadmin/contactmessages" },
  { label: "Add or manage users", href: "/hcadmin/usermanagement" },
  { label: "Staff attendance (coming soon)", href: "/hcadmin/staffattendance" },
];

const card = "rounded-lg border border-slate-200 bg-white";

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#013486]">Welcome back</h1>
        <p className="mt-1 text-sm text-slate-500">
          Here is what is happening on your website.
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-3">
        {STATS.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className={`${card} p-5 hover:border-[#013486]`}
          >
            <p className="text-sm text-slate-500">{s.label}</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">—</p>
          </Link>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <div className={card}>
          <h2 className="border-b border-slate-200 px-5 py-4 font-semibold text-slate-800">
            Recent messages
          </h2>
          <p className="px-5 py-12 text-center text-sm text-slate-500">
            Messages are not connected yet.
          </p>
        </div>

        <div className={`${card} self-start`}>
          <h2 className="border-b border-slate-200 px-5 py-4 font-semibold text-slate-800">
            Shortcuts
          </h2>
          <ul className="divide-y divide-slate-100">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="block px-5 py-3.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-[#013486]"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
