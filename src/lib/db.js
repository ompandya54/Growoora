import "server-only";
import { MongoClient } from "mongodb";

// One MongoClient per server instance. In dev, hot reloads re-run this module,
// so the client is kept on globalThis to avoid opening a new pool each time.
const globalForMongo = globalThis;

export function isDbConfigured() {
  return Boolean(process.env.MONGODB_URI);
}

export async function getDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");

  if (!globalForMongo._growooraMongo) {
    const client = new MongoClient(uri, { maxPoolSize: 5, serverSelectionTimeoutMS: 8000 });
    globalForMongo._growooraMongo = client.connect();
  }

  try {
    const client = await globalForMongo._growooraMongo;
    // MONGODB_DB overrides the database named in the URI (e.g. /growoora_db).
    return client.db(process.env.MONGODB_DB || undefined);
  } catch (err) {
    // Don't cache a failed connection: the next request should retry.
    globalForMongo._growooraMongo = undefined;
    throw err;
  }
}
