import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/AdminClient";
import { getAdmin } from "@/lib/adminAuth";

export const metadata = { title: "Sign in" };

export default async function AdminLoginPage() {
  const admin = await getAdmin().catch(() => null);
  if (admin) redirect("/admin");

  return (
    <main className="min-h-screen grid place-items-center px-4 py-16">
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-full bg-[#111] text-[#8FE63B] grid place-items-center font-extrabold">
            G
          </span>
          <span className="font-mono text-xs tracking-[0.2em] uppercase">Growoora Admin</span>
        </div>
        <h1 className="mt-8 text-3xl font-extrabold tracking-[-0.03em]">Inquiries inbox</h1>
        <p className="mt-2 text-[15px] text-[#555754]">Sign in to see the briefs sent through the contact form.</p>
        <div className="mt-8 rounded-[28px] bg-white p-6 sm:p-7 border border-[#111]/5 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.25)]">
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
