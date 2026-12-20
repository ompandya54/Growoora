import Link from "next/link";
import { LogOut } from "lucide-react";

const IST = "Asia/Kolkata";

export function formatDate(iso) {
  if (!iso) return "";
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: IST,
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function timeAgo(iso, now = Date.now()) {
  const s = Math.max(0, Math.round((now - new Date(iso).getTime()) / 1000));
  if (s < 60) return "just now";
  const m = Math.round(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.round(h / 24);
  if (d < 30) return `${d}d ago`;
  return formatDate(iso).split(",")[0];
}

/** Indian numbers without a country code get +91 for WhatsApp and calls. */
export function phoneLinks(phone) {
  const digits = String(phone || "").replace(/\D/g, "");
  if (digits.length < 7) return null;
  const intl = digits.length === 10 ? `91${digits}` : digits.replace(/^0+/, "");
  return { wa: `https://wa.me/${intl}`, tel: `tel:+${intl}` };
}

export function AdminTopBar({ email }) {
  return (
    <header className="sticky top-0 z-30 bg-[#111111] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/admin" className="flex items-center gap-3">
          <span className="w-8 h-8 rounded-full bg-[#8FE63B] text-[#111] grid place-items-center font-extrabold text-sm">
            G
          </span>
          <span className="font-mono text-xs tracking-[0.2em] uppercase">
            Growoora <span className="text-[#8FE63B]">Admin</span>
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="hidden sm:inline-flex rounded-full px-4 py-2 text-xs font-bold text-white/70 hover:text-white"
          >
            View site
          </Link>
          {email && <span className="hidden md:inline text-xs text-white/50 mr-2">{email}</span>}
          <form method="post" action="/api/admin/logout">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-bold hover:bg-white/20 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" /> Log out
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}

export function SetupNotice({ missing }) {
  return (
    <div className="max-w-2xl mx-auto mt-16 rounded-[28px] bg-white p-8 border border-[#111]/5">
      <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#20A85A]">Setup needed</p>
      <h1 className="mt-3 text-2xl font-extrabold tracking-tight">Connect the database</h1>
      <p className="mt-3 text-[15px] text-[#555754] leading-relaxed">
        These environment variables are missing: <strong className="text-[#111]">{missing.join(", ")}</strong>.
        Add them in Vercel (Project → Settings → Environment Variables) and in <code>.env.local</code> for local
        development, then redeploy. See <code>ADMIN-SETUP.md</code> in the project.
      </p>
    </div>
  );
}
