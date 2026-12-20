import { getAdmin } from "@/lib/adminAuth";

// GET /api/admin/session  ->  { authenticated: true, admin: { email, name } }
//                          or { authenticated: false } with status 401
export async function GET() {
  const headers = { "Cache-Control": "no-store" };
  try {
    const admin = await getAdmin();
    if (!admin) return Response.json({ authenticated: false }, { status: 401, headers });
    return Response.json({ authenticated: true, admin: { email: admin.email, name: admin.name } }, { headers });
  } catch (err) {
    console.error("[admin] session check failed:", err);
    return Response.json({ authenticated: false, error: "Database unavailable." }, { status: 500, headers });
  }
}
