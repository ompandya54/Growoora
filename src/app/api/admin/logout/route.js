import { endSession, isSameOrigin } from "@/lib/adminAuth";

// POST /api/admin/logout
// From the admin's "Log out" form this redirects to the login page; from
// fetch() (Accept: application/json) it answers { ok: true }.
export async function POST(request) {
  if (!isSameOrigin(request)) {
    return Response.json({ ok: false, error: "Forbidden." }, { status: 403 });
  }

  await endSession();

  if ((request.headers.get("accept") || "").includes("application/json")) {
    return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  }
  return Response.redirect(new URL("/admin/login", request.url), 303);
}
