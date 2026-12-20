"use server";

import {
  CONTACT_BUDGETS,
  CONTACT_SERVICES,
  CONTACT_TIMELINES,
  MESSAGE_MAX,
  validateContact,
} from "@/data/contact";
import { isDbConfigured } from "@/lib/db";
import { createInquiry } from "@/lib/inquiries";

const MIN_FILL_MS = 3000; // Faster than this is almost certainly a bot.

function clean(value, max) {
  return String(value ?? "").trim().slice(0, max);
}

export async function submitContact(_prevState, formData) {
  // Spam guards: a hidden field humans never fill, and a minimum fill time.
  // Bots get a fake success so they don't learn what tripped them.
  const startedAt = Number(formData.get("_started")) || 0;
  if (formData.get("company_website") || Date.now() - startedAt < MIN_FILL_MS) {
    return { status: "success", ref: makeRef() };
  }

  const data = {
    name: clean(formData.get("name"), 80),
    email: clean(formData.get("email"), 120),
    company: clean(formData.get("company"), 120),
    phone: clean(formData.get("phone"), 30),
    services: formData
      .getAll("services")
      .map(String)
      .filter((s) => CONTACT_SERVICES.includes(s)),
    budget: CONTACT_BUDGETS.includes(formData.get("budget")) ? formData.get("budget") : "",
    timeline: CONTACT_TIMELINES.includes(formData.get("timeline"))
      ? formData.get("timeline")
      : "",
    message: clean(formData.get("message"), MESSAGE_MAX),
  };

  const errors = validateContact(data);
  if (Object.keys(errors).length) {
    return { status: "error", errors, message: "A few details need a look." };
  }

  const ref = makeRef();

  // Save to the admin inbox and email at the same time. The brief counts as
  // received if either worked, so an email outage never loses a lead.
  const [saved, emailed] = await Promise.all([save(data, ref), deliver(data, ref)]);
  if (!saved && !emailed) {
    return {
      status: "error",
      errors: {},
      message:
        "We couldn't send your brief just now. Please try again, or email us directly.",
    };
  }

  return { status: "success", ref };
}

function makeRef() {
  const rand = Math.random().toString(36).slice(2, 4).toUpperCase();
  return `GRW-${Date.now().toString(36).slice(-5).toUpperCase()}${rand}`;
}

async function save(data, ref) {
  if (!isDbConfigured()) return false;
  try {
    await createInquiry({ ...data, ref });
    return true;
  } catch (err) {
    console.error("[contact] saving to database failed:", err);
    return false;
  }
}

// Emails the brief through Resend when it is configured. Returns true if sent.
async function deliver(data, ref) {
  try {
    return await sendEmail(data, ref);
  } catch (err) {
    console.error("[contact] email failed:", err);
    return false;
  }
}

async function sendEmail(data, ref) {
  const text = [
    `New project brief ${ref}`,
    "",
    `Name:     ${data.name}`,
    `Email:    ${data.email}`,
    `Company:  ${data.company || "-"}`,
    `Phone:    ${data.phone || "-"}`,
    `Services: ${data.services.join(", ") || "-"}`,
    `Budget:   ${data.budget || "-"}`,
    `Timeline: ${data.timeline || "-"}`,
    "",
    data.message,
    "",
    "Open in admin: https://www.growoora.com/admin",
  ].join("\n");

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !to) {
    if (process.env.NODE_ENV !== "production") {
      // Local development without email: log it so the brief is still visible.
      console.info(`[contact] (dev, not emailed)\n${text}`);
      return !isDbConfigured();
    }
    return false;
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Growoora Website <onboarding@resend.dev>",
      to: [to],
      reply_to: data.email,
      subject: `New brief ${ref} from ${data.name}${data.company ? ` (${data.company})` : ""}`,
      text,
    }),
  });

  if (!res.ok) {
    throw new Error(`Resend responded ${res.status}: ${await res.text()}`);
  }
  return true;
}
