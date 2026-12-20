import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Mail, MessageCircle, Phone } from "lucide-react";
import { CopyButton, DeleteButton, StatusSelect, SubmitButton } from "@/components/admin/AdminClient";
import { AdminTopBar, formatDate, phoneLinks } from "@/components/admin/AdminShell";
import { statusMeta } from "@/data/inquiryStatus";
import { addNote, removeInquiry, updateStatus } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/adminAuth";
import { getInquiry } from "@/lib/inquiries";

export const metadata = { title: "Inquiry" };

function Field({ label, children }) {
  return (
    <div>
      <dt className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#555754]">{label}</dt>
      <dd className="mt-1 text-[15px] font-semibold break-words">{children || <span className="text-[#555754] font-normal">-</span>}</dd>
    </div>
  );
}

export default async function InquiryPage({ params }) {
  const admin = await requireAdmin();
  const { id } = await params;
  const it = await getInquiry(id);
  if (!it) notFound();

  const meta = statusMeta(it.status);
  const links = phoneLinks(it.phone);
  const firstName = it.name.split(" ")[0];
  const waText = encodeURIComponent(`Hi ${firstName}, this is Growoora. Thanks for your brief (${it.ref}). `);
  const mailSubject = encodeURIComponent(`Re: your brief ${it.ref} | Growoora`);

  const actions = [
    links && { href: `${links.wa}?text=${waText}`, label: "WhatsApp", icon: MessageCircle, primary: true, external: true },
    links && { href: links.tel, label: "Call", icon: Phone },
    { href: `mailto:${it.email}?subject=${mailSubject}`, label: "Email", icon: Mail, primary: !links },
  ].filter(Boolean);

  return (
    <>
      <AdminTopBar email={admin.email} />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <Link href="/admin" className="inline-flex items-center gap-2 text-sm font-bold text-[#555754] hover:text-[#111]">
          <ArrowLeft className="w-4 h-4" /> All inquiries
        </Link>

        <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`inline-flex rounded-full px-3 py-1 text-[11px] font-bold ${meta.chip}`}>{meta.label}</span>
              <span className="font-mono text-xs text-[#555754]">{it.ref}</span>
            </div>
            <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] break-words">{it.name}</h1>
            <p className="mt-1 text-[#555754]">
              {it.company ? `${it.company} · ` : ""}Received {formatDate(it.createdAt)}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {actions.map((a) => (
              <a
                key={a.label}
                href={a.href}
                {...(a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-colors ${
                  a.primary ? "bg-[#8FE63B] text-[#111] hover:bg-[#7CD829]" : "bg-white border border-[#111]/10 hover:border-[#111]"
                }`}
              >
                <a.icon className="w-4 h-4" /> {a.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 space-y-5">
            <section className="rounded-[28px] bg-white border border-[#111]/5 p-6 sm:p-8">
              <h2 className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#20A85A]">Project brief</h2>
              <p className="mt-4 whitespace-pre-wrap text-[15px] leading-relaxed">{it.message}</p>
              <dl className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5 border-t border-[#111]/5 pt-6">
                <Field label="Services">{it.services?.join(", ")}</Field>
                <Field label="Budget">{it.budget}</Field>
                <Field label="Timeline">{it.timeline}</Field>
              </dl>
            </section>

            <section className="rounded-[28px] bg-white border border-[#111]/5 p-6 sm:p-8">
              <h2 className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#20A85A]">Notes</h2>
              {it.notes.length > 0 ? (
                <ol className="mt-5 space-y-3">
                  {[...it.notes].reverse().map((n, i) => (
                    <li key={`${n.at}-${i}`} className="rounded-2xl bg-[#F4F4F0] px-4 py-3">
                      <p className="whitespace-pre-wrap text-sm leading-relaxed">{n.text}</p>
                      <p className="mt-1.5 text-[11px] text-[#555754]">{formatDate(n.at)}</p>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="mt-3 text-sm text-[#555754]">No notes yet. Log calls, quotes and next steps here.</p>
              )}
              <form action={addNote} className="mt-5 space-y-3">
                <input type="hidden" name="id" value={it._id} />
                <textarea
                  name="note"
                  required
                  rows={3}
                  maxLength={2000}
                  placeholder="e.g. Called, sending quote by Friday"
                  className="w-full rounded-2xl border border-[#111]/10 bg-white px-4 py-3 text-sm outline-none focus:border-[#111] focus:ring-4 focus:ring-[#8FE63B]/40 resize-y"
                />
                <SubmitButton className="rounded-full bg-[#111] text-white px-5 py-2.5 text-sm font-bold hover:bg-[#20A85A] disabled:opacity-60 transition-colors">
                  Add note
                </SubmitButton>
              </form>
            </section>
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <section className="rounded-[28px] bg-white border border-[#111]/5 p-6">
              <h2 className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#20A85A]">Status</h2>
              <div className="mt-4">
                <StatusSelect id={it._id} status={it.status} action={updateStatus} />
              </div>
            </section>

            <section className="rounded-[28px] bg-[#111111] text-white p-6">
              <h2 className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#8FE63B]">Contact</h2>
              <dl className="mt-4 space-y-4">
                <div>
                  <dt className="text-xs text-white/50">Email</dt>
                  <dd className="mt-0.5 flex items-center justify-between gap-3">
                    <a href={`mailto:${it.email}`} className="font-semibold break-all hover:text-[#8FE63B]">{it.email}</a>
                    <CopyButton value={it.email} />
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-white/50">Phone</dt>
                  <dd className="mt-0.5 flex items-center justify-between gap-3">
                    {it.phone ? (
                      <>
                        <a href={links?.tel} className="font-semibold hover:text-[#8FE63B]">{it.phone}</a>
                        <CopyButton value={it.phone} />
                      </>
                    ) : (
                      <span className="text-white/50">Not given</span>
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-white/50">Company</dt>
                  <dd className="mt-0.5 font-semibold">{it.company || <span className="text-white/50 font-normal">Not given</span>}</dd>
                </div>
              </dl>
            </section>

            <div className="px-2">
              <DeleteButton id={it._id} action={removeInquiry} />
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
