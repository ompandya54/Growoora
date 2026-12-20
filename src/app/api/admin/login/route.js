import { attemptLogin, isSameOrigin } from "@/lib/adminAuth";

// POST /api/admin/login  { email, password }
// 200 { ok: true } and sets the session cookie, or an error with a message.
const ERRORS = {
  wrong: [401, "Wrong email or password."],
  locked: [429, "Too many tries. Wait 15 minutes and try again."],
  unconfigured: [503, "Admin isn't set up yet. Add ADMIN_SESSION_SECRET to the environment."],
};

const json = (body, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request) {
  if (!isSameOrigin(request)) return json({ ok: false, error: "Forbidden." }, 403);

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Send JSON: { email, password }." }, 400);
  }

  const email = String(body?.email || "").trim().slice(0, 120);
  const password = String(body?.password || "").slice(0, 200);
  if (!email || !password) return json({ ok: false, error: "Enter your email and password." }, 400);

  let result;
  try {
    result = await attemptLogin(email, password);
  } catch (err) {
    console.error("[admin] login failed:", err);
    return json({ ok: false, error: "Couldn't reach the database. Try again in a minute." }, 500);
  }

  if (result === "ok") return json({ ok: true });
  const [status, error] = ERRORS[result];
  return json({ ok: false, error }, status);
}
