import "server-only";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/db";
import { INQUIRY_STATUSES } from "@/data/inquiryStatus";

const PAGE_SIZE = 25;

let indexesReady = false;

async function collection() {
  const db = await getDb();
  const col = db.collection("inquiries");
  if (!indexesReady) {
    await Promise.all([
      col.createIndex({ createdAt: -1 }),
      col.createIndex({ status: 1, createdAt: -1 }),
      col.createIndex({ ref: 1 }, { unique: true }),
    ]);
    indexesReady = true;
  }
  return col;
}

function toId(id) {
  return ObjectId.isValid(id) ? new ObjectId(id) : null;
}

function serialize(doc) {
  if (!doc) return null;
  return {
    ...doc,
    _id: doc._id.toString(),
    createdAt: doc.createdAt?.toISOString(),
    updatedAt: doc.updatedAt?.toISOString(),
    notes: (doc.notes || []).map((n) => ({ ...n, at: n.at?.toISOString() })),
  };
}

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function createInquiry(data, meta = {}) {
  const col = await collection();
  const now = new Date();
  await col.insertOne({
    ...data,
    status: "new",
    notes: [],
    source: meta.source || "contact",
    page: meta.page || "",
    createdAt: now,
    updatedAt: now,
  });
}

export async function listInquiries({ status = "all", q = "", page = 1 } = {}) {
  const col = await collection();
  const filter = {};
  if (INQUIRY_STATUSES.some((s) => s.id === status)) filter.status = status;
  const term = q.trim().slice(0, 80);
  if (term) {
    const re = new RegExp(escapeRegex(term), "i");
    filter.$or = [{ name: re }, { email: re }, { company: re }, { phone: re }, { ref: re }, { message: re }];
  }

  const current = Math.max(1, Number(page) || 1);
  const [items, total] = await Promise.all([
    col
      .find(filter, { projection: { message: 1, name: 1, email: 1, company: 1, phone: 1, services: 1, budget: 1, timeline: 1, status: 1, ref: 1, createdAt: 1 } })
      .sort({ createdAt: -1 })
      .skip((current - 1) * PAGE_SIZE)
      .limit(PAGE_SIZE)
      .toArray(),
    col.countDocuments(filter),
  ]);

  return {
    items: items.map(serialize),
    total,
    page: current,
    pages: Math.max(1, Math.ceil(total / PAGE_SIZE)),
  };
}

export async function inquiryCounts() {
  const col = await collection();
  const rows = await col.aggregate([{ $group: { _id: "$status", n: { $sum: 1 } } }]).toArray();
  const counts = { all: 0 };
  for (const s of INQUIRY_STATUSES) counts[s.id] = 0;
  for (const r of rows) {
    counts[r._id] = r.n;
    counts.all += r.n;
  }
  return counts;
}

export async function getInquiry(id) {
  const _id = toId(id);
  if (!_id) return null;
  const col = await collection();
  return serialize(await col.findOne({ _id }));
}

export async function setInquiryStatus(id, status) {
  const _id = toId(id);
  if (!_id || !INQUIRY_STATUSES.some((s) => s.id === status)) return;
  const col = await collection();
  await col.updateOne({ _id }, { $set: { status, updatedAt: new Date() } });
}

export async function addInquiryNote(id, text) {
  const _id = toId(id);
  const body = String(text || "").trim().slice(0, 2000);
  if (!_id || !body) return;
  const col = await collection();
  await col.updateOne(
    { _id },
    { $push: { notes: { text: body, at: new Date() } }, $set: { updatedAt: new Date() } }
  );
}

export async function deleteInquiry(id) {
  const _id = toId(id);
  if (!_id) return;
  const col = await collection();
  await col.deleteOne({ _id });
}
