import Link from "next/link";
import { ArrowRight, Inbox, Search } from "lucide-react";
import { AdminTopBar, SetupNotice, timeAgo } from "@/components/admin/AdminShell";
import { INQUIRY_STATUSES, statusMeta } from "@/data/inquiryStatus";
import { requireAdmin } from "@/lib/adminAuth";
import { isDbConfigured } from "@/lib/db";
import { inquiryCounts, listInquiries } from "@/lib/inquiries";

export const metadata = { title: "Inquiries" };

const TABS = [{ id: "all", label: "All" }, ...INQUIRY_STATUSES];

function hrefFor({ status, q, page }) {
  const p = new URLSearchParams();
  if (status && status !== "all") p.set("status", status);
  if (q) p.set("q", q);
  if (page && page > 1) p.set("page", String(page));
  const s = p.toString();
  return s ? `/admin?${s}` : "/admin";
}

export default async function AdminInboxPage({ searchParams }) {
  const admin = await requireAdmin();

  if (!isDbConfigured()) {
    return (
      <>
        <AdminTopBar email={admin.email} />
        <SetupNotice missing={["MONGODB_URI"]} />
      </>
    );
  }

  const sp = await searchParams;
  const status = typeof sp.status === "string" ? sp.status : "all";
  const q = typeof sp.q === "string" ? sp.q : "";
  const page = Number(sp.page) || 1;

  const [counts, result] = await Promise.all([inquiryCounts(), listInquiries({ status, q, page })]);

  const stats = [
    { label: "Total inquiries", value: counts.all },
    { label: "New, not replied", value: counts.new, accent: true },
    { label: "In progress", value: counts.contacted + counts.proposal },
    { label: "Won", value: counts.won },
  ];

  return (
    <>
      <AdminTopBar email={admin.email} />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#20A85A]">Contact form</p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-[-0.03em]">Inquiries</h1>
          </div>
          <form action="/admin" className="relative w-full sm:w-80">
            {status !== "all" && <input type="hidden" name="status" value={status} />}
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#555754]" />
            <input
              type="search"
              name="q"
              defaultValue={q}
              placeholder="Search name, email, phone, ref…"
              className="w-full rounded-full border border-[#111]/10 bg-white pl-10 pr-4 py-3 text-sm outline-none focus:border-[#111] focus:ring-4 focus:ring-[#8FE63B]/40"
            />
          </form>
        </div>

        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3">
          {stats.map((s) => (
            <div
              key={s.label}
              className={`rounded-3xl p-5 ${s.accent ? "bg-[#111111] text-white" : "bg-white border border-[#111]/5"}`}
            >
              <p className={`text-xs font-semibold ${s.accent ? "text-white/60" : "text-[#555754]"}`}>{s.label}</p>
              <p className={`mt-2 text-3xl font-extrabold tracking-tight ${s.accent ? "text-[#8FE63B]" : ""}`}>
                {s.value}
              </p>
            </div>
          ))}
        </div>

        <nav aria-label="Filter by status" className="mt-8 -mx-4 px-4 overflow-x-auto">
          <ul className="flex gap-2 w-max">
            {TABS.map((t) => {
              const active = status === t.id;
              return (
                <li key={t.id}>
                  <Link
                    href={hrefFor({ status: t.id, q })}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                      active ? "bg-[#111111] text-white" : "bg-white text-[#111]/70 hover:text-[#111] border border-[#111]/5"
                    }`}
                  >
                    {t.dot && <span className={`w-2 h-2 rounded-full ${t.dot}`} />}
                    {t.label}
                    <span className={active ? "text-[#8FE63B]" : "text-[#555754]"}>{counts[t.id] ?? 0}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <section className="mt-5 rounded-[28px] bg-white border border-[#111]/5 overflow-hidden">
          {result.items.length === 0 ? (
            <div className="py-20 px-6 text-center">
              <Inbox className="w-10 h-10 mx-auto text-[#555754]/50" />
              <p className="mt-4 font-bold">{q || status !== "all" ? "Nothing matches this filter." : "No inquiries yet."}</p>
              <p className="mt-1 text-sm text-[#555754]">
                {q || status !== "all" ? (
                  <Link href="/admin" className="underline">Clear filters</Link>
                ) : (
                  "Briefs sent from the contact page will show up here."
                )}
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#111]/5">
              {result.items.map((it) => {
                const meta = statusMeta(it.status);
                return (
                  <li key={it._id}>
                    <Link
                      href={`/admin/inquiries/${it._id}`}
                      className="group grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-center px-5 sm:px-6 py-4 hover:bg-[#F4F4F0]/70 transition-colors"
                    >
                      <div className="md:col-span-4 min-w-0">
                        <div className="flex items-center gap-2">
                          {it.status === "new" && <span className="w-2 h-2 rounded-full bg-[#8FE63B] shrink-0" aria-label="New" />}
                          <p className={`truncate ${it.status === "new" ? "font-extrabold" : "font-bold"}`}>{it.name}</p>
                        </div>
                        <p className="truncate text-xs text-[#555754]">
                          {it.company ? `${it.company} · ` : ""}
                          {it.email}
                        </p>
                      </div>
                      <p className="md:col-span-4 text-sm text-[#555754] line-clamp-2 md:line-clamp-1">
                        {it.services?.length ? <span className="font-semibold text-[#111]">{it.services.join(", ")}: </span> : null}
                        {it.message}
                      </p>
                      <div className="md:col-span-2 flex md:justify-center">
                        <span className={`inline-flex rounded-full px-3 py-1 text-[11px] font-bold ${meta.chip}`}>{meta.label}</span>
                      </div>
                      <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-3 text-xs text-[#555754]">
                        <span title={it.createdAt}>{timeAgo(it.createdAt)}</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {result.pages > 1 && (
          <div className="mt-6 flex items-center justify-between text-sm">
            <span className="text-[#555754]">
              Page {result.page} of {result.pages} · {result.total} inquiries
            </span>
            <div className="flex gap-2">
              {result.page > 1 && (
                <Link href={hrefFor({ status, q, page: result.page - 1 })} className="rounded-full bg-white border border-[#111]/10 px-4 py-2 font-bold">
                  Previous
                </Link>
              )}
              {result.page < result.pages && (
                <Link href={hrefFor({ status, q, page: result.page + 1 })} className="rounded-full bg-[#111] text-white px-4 py-2 font-bold">
                  Next
                </Link>
              )}
            </div>
          </div>
        )}
      </main>
    </>
  );
}
