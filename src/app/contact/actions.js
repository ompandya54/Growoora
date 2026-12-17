"use server";

import {
  CONTACT_BUDGETS,
  CONTACT_SERVICES,
  CONTACT_TIMELINES,
  MESSAGE_MAX,
  validateContact,
} from "@/data/contact";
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
  try {
    await deliver(data, ref);
  } catch (err) {
    console.error("[contact] delivery failed:", err);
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
  return `GRW-${Date.now().toString(36).slice(-5).toUpperCase()}`;
}

async function deliver(data, ref) {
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
  ].join("\n");

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !to) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("RESEND_API_KEY / CONTACT_TO_EMAIL are not set");
    }
    // Local development: no email service configured, so just log it.
    console.info(`[contact] (dev, not emailed)\n${text}`);
    return;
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
}
