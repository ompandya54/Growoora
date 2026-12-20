// Creates an admin, or resets an existing admin's password.
//
//   node scripts/seed-admin.mjs <email> <password> [name]
//
// Reads MONGODB_URI from .env.local. The password is stored as a scrypt hash,
// never as plain text. Changing a password logs that admin out everywhere.

import { MongoClient } from "mongodb";
import { hashPassword } from "../src/lib/password.mjs";

try {
  process.loadEnvFile(".env.local");
} catch {
  // Fine when MONGODB_URI is already in the environment.
}

const [email, password, name = ""] = process.argv.slice(2);
if (!email || !password) {
  console.error("Usage: node scripts/seed-admin.mjs <email> <password> [name]");
  process.exit(1);
}
if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
  console.error("That email doesn't look right.");
  process.exit(1);
}
if (password.length < 8) {
  console.error("Use a password of at least 8 characters.");
  process.exit(1);
}
if (!process.env.MONGODB_URI) {
  console.error("MONGODB_URI is not set (add it to .env.local).");
  process.exit(1);
}

const client = await new MongoClient(process.env.MONGODB_URI).connect();
try {
  const col = client.db(process.env.MONGODB_DB || undefined).collection("admins");
  await col.createIndex({ email: 1 }, { unique: true });

  const now = new Date();
  const res = await col.updateOne(
    { email: email.trim().toLowerCase() },
    {
      $set: { passwordHash: await hashPassword(password), name, updatedAt: now },
      $setOnInsert: { email: email.trim().toLowerCase(), role: "owner", createdAt: now },
    },
    { upsert: true }
  );

  console.log(
    res.upsertedCount
      ? `Admin created: ${email.trim().toLowerCase()}`
      : `Password updated for: ${email.trim().toLowerCase()}`
  );
} finally {
  await client.close();
}
