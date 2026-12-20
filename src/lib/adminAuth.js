import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { ObjectId } from "mongodb";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { getDb } from "@/lib/db";
import { DUMMY_HASH, verifyPassword } from "@/lib/password.mjs";

// Admin accounts live in the `admins` collection (email + scrypt hash), added
// with `node scripts/seed-admin.mjs`. A login sets a signed, httpOnly cookie
// holding the admin's id and a fingerprint of their password hash, so
// changing an admin's password logs out every session of that admin.

const COOKIE = "grw_admin";
const SESSION_DAYS = 7;
const MAX_FAILS = 8; // per IP, per 15 minutes
const FAIL_WINDOW_MS = 15 * 60 * 1000;

export function isAdminConfigured() {
  return (process.env.ADMIN_SESSION_SECRET || "").length >= 32;
}

function sign(value) {
  return createHmac("sha256", process.env.ADMIN_SESSION_SECRET).update(value).digest("base64url");
}

function safeEqual(a, b) {
  const ha = createHash("sha256").update(String(a)).digest();
  const hb = createHash("sha256").update(String(b)).digest();
  return timingSafeEqual(ha, hb);
}

function fingerprint(passwordHash) {
  return createHash("sha256").update(passwordHash).digest("base64url").slice(0, 16);
}

function makeToken(admin) {
  const payload = Buffer.from(
    JSON.stringify({
      sub: admin._id.toString(),
      pv: fingerprint(admin.passwordHash),
      exp: Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000,
    })
  ).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

function readToken(token) {
  if (!token || !isAdminConfigured()) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig || !safeEqual(sig, sign(payload))) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString());
    if (typeof data.exp !== "number" || data.exp <= Date.now() || !ObjectId.isValid(data.sub)) return null;
    return data;
  } catch {
    return null;
  }
}

async function admins() {
  return (await getDb()).collection("admins");
}

/** The signed-in admin ({ id, email, name }) or null. */
export async function getAdmin() {
  const store = await cookies();
  const data = readToken(store.get(COOKIE)?.value);
  if (!data) return null;
  const admin = await (await admins()).findOne({ _id: new ObjectId(data.sub) });
  if (!admin || fingerprint(admin.passwordHash) !== data.pv) return null;
  return { id: admin._id.toString(), email: admin.email, name: admin.name || "" };
}

/** Call at the top of every admin page and admin server action. */
export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}

async function clientIp() {
  const h = await headers();
  return (h.get("x-forwarded-for") || "").split(",")[0].trim() || h.get("x-real-ip") || "unknown";
}

async function attempts() {
  const col = (await getDb()).collection("admin_login_attempts");
  await col.createIndex({ at: 1 }, { expireAfterSeconds: FAIL_WINDOW_MS / 1000 });
  return col;
}

/** Returns "ok" | "wrong" | "locked" | "unconfigured". Sets the cookie on "ok". */
export async function attemptLogin(email, password) {
  if (!isAdminConfigured()) return "unconfigured";

  const ip = await clientIp();
  const fails = await attempts();
  const since = new Date(Date.now() - FAIL_WINDOW_MS);
  if ((await fails.countDocuments({ ip, at: { $gte: since } })) >= MAX_FAILS) return "locked";

  const admin = await (await admins()).findOne({ email: String(email).trim().toLowerCase() });
  const valid = await verifyPassword(password, admin?.passwordHash || DUMMY_HASH);

  if (!admin || !valid) {
    await fails.insertOne({ ip, at: new Date() });
    return "wrong";
  }

  await fails.deleteMany({ ip });
  await (await admins()).updateOne({ _id: admin._id }, { $set: { lastLoginAt: new Date() } });

  const store = await cookies();
  store.set(COOKIE, makeToken(admin), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  });
  return "ok";
}

export async function endSession() {
  const store = await cookies();
  store.delete(COOKIE);
}

/** Blocks cross-site POSTs to the admin API (CSRF). */
export function isSameOrigin(request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}
