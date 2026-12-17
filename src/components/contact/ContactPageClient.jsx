"use client";

import React, { useActionState, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Copy, Globe, Mail, Phone } from "lucide-react";
import { submitContact } from "@/app/contact/actions";
import {
  CONTACT_BUDGETS,
  CONTACT_SERVICES,
  CONTACT_TIMELINES,
  MESSAGE_MAX,
  validateContact,
} from "@/data/contact";
import { growooraContact } from "@/data/services";
import useMagnetic from "@/components/common/useMagnetic";

const EMPTY_FORM = {
  name: "",
  email: "",
  company: "",
  phone: "",
  services: [],
  budget: "",
  timeline: "",
  message: "",
};

const INITIAL_STATE = { status: "idle" };

// 14 particles spread around a circle for the success burst.
const BURST = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2;
  const dist = 70 + (i % 3) * 22;
  return {
    tx: `${Math.round(Math.cos(angle) * dist)}px`,
    ty: `${Math.round(Math.sin(angle) * dist)}px`,
    size: 6 + (i % 4) * 2,
    green: i % 2 === 0,
  };
});

// Eased window scroll (slower and softer than the browser's built-in smooth scroll).
function glideTo(targetY, duration = 1100) {
  const startY = window.scrollY;
  const distance = targetY - startY;
  const t0 = performance.now();
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  let frame;
  const step = (now) => {
    const t = Math.min((now - t0) / duration, 1);
    window.scrollTo({ top: startY + distance * ease(t), behavior: "instant" });
    if (t < 1) frame = requestAnimationFrame(step);
  };
  frame = requestAnimationFrame(step);
  return () => cancelAnimationFrame(frame);
}

const MARQUEE = ["WEB", "APPS", "AI", "SOFTWARE", "CLOUD", "BRANDING", "GROWTH", "GAMES"];

/* ------------------------------------------------------------------ */

export default function ContactPageClient() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [edited, setEdited] = useState({});
  const [dismissedRef, setDismissedRef] = useState(null);
  const startedAt = useRef(0);
  const formRef = useRef(null);
  const cardRef = useRef(null);
  const formHeight = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const [state, formAction, pending] = useActionState(async (prev, formData) => {
    setEdited({});
    const values = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      message: String(formData.get("message") ?? ""),
    };
    const errors = validateContact(values);
    if (Object.keys(errors).length) {
      return { status: "error", errors, message: "A few details need a look.", at: Date.now() };
    }
    // Remember how tall the form was, for a smooth hand-off to the success panel.
    formHeight.current = cardRef.current?.offsetHeight ?? 0;
    formData.set("_started", String(startedAt.current));
    const result = await submitContact(prev, formData);
    return { ...result, at: Date.now() };
  }, INITIAL_STATE);

  // After a failed submit, move focus to the first field that needs fixing.
  useEffect(() => {
    if (state.status !== "error" || !state.errors) return;
    const first = ["name", "email", "phone", "message"].find((k) => state.errors[k]);
    if (first) document.getElementById(first)?.focus({ preventScroll: false });
  }, [state]);

  const sent = state.status === "success" && state.ref !== dismissedRef;

  // The success panel is much shorter than the form. Swapping them directly
  // makes the page shrink and jump toward the footer. Instead: keep the card at
  // the form's height, glide up to it, then let it shrink to fit.
  useLayoutEffect(() => {
    const card = cardRef.current;
    if (!sent || !card) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    card.style.transition = "none";
    card.style.minHeight = `${formHeight.current}px`;
    const GLIDE_MS = 1100;
    const top = Math.max(card.getBoundingClientRect().top + window.scrollY - 100, 0);
    let stopGlide = () => {};
    if (reduceMotion) window.scrollTo({ top, behavior: "instant" });
    else stopGlide = glideTo(top, GLIDE_MS);

    const release = setTimeout(
      () => {
        card.style.transition = "min-height 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)";
        card.style.minHeight = "0px";
      },
      reduceMotion ? 0 : GLIDE_MS
    );
    return () => {
      clearTimeout(release);
      stopGlide();
    };
  }, [sent]);


  const update = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    setEdited((e) => ({ ...e, [key]: true }));
  };

  const toggleService = (service) => {
    setForm((f) => ({
      ...f,
      services: f.services.includes(service)
        ? f.services.filter((s) => s !== service)
        : [...f.services, service],
    }));
  };

  const errorFor = (key) =>
    state.status === "error" && !edited[key] ? state.errors?.[key] : undefined;

  const resetForm = () => {
    setDismissedRef(state.ref);
    if (cardRef.current) {
      cardRef.current.style.transition = "";
      cardRef.current.style.minHeight = "";
    }
    setForm(EMPTY_FORM);
    startedAt.current = Date.now();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const steps = [
    form.services.length > 0,
    form.name.trim().length >= 2,
    form.email.includes("@"),
    !!form.budget,
    !!form.timeline,
    form.message.trim().length >= 20,
  ];
  const progress = Math.round((steps.filter(Boolean).length / steps.length) * 100);

  return (
    // overflow-x-clip (not overflow-hidden) so position: sticky still works inside.
    <div className="relative overflow-x-clip">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -top-40 right-[-10%] w-[620px] h-[620px] rounded-full bg-[#8FE63B]/25 blur-[120px]" />

      <ContactHero />

      <section className="relative max-w-6xl mx-auto px-4 sm:px-6 pb-20 sm:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* ------------------------- Form card ------------------------- */}
          <div
            ref={cardRef}
            className="contact-rise lg:col-span-7 rounded-[30px] sm:rounded-[36px] bg-white border border-black/10 shadow-[0_20px_60px_rgba(0,0,0,0.06)] overflow-hidden"
            style={{ animationDelay: "0.45s" }}
          >
            {sent ? (
              <SuccessPanel name={form.name} refId={state.ref} onReset={resetForm} />
            ) : (
              <form
                ref={formRef}
                action={formAction}
                noValidate
                className="p-6 sm:p-10 space-y-10"
              >
                {/* Progress */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-widest">
                    <span className="text-[#111111]/50">Your brief</span>
                    <span className={progress === 100 ? "text-[#20A85A]" : "text-[#111111]"}>
                      {progress === 100 ? "Ready to send ✓" : `${progress}% complete`}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-black/5 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#8FE63B] transition-[width] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
                      style={{ width: `${Math.max(progress, 3)}%` }}
                    />
                  </div>
                </div>

                {/* Honeypot: hidden from people, tempting to bots */}
                <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
                  <label htmlFor="company_website">Company website</label>
                  <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
                </div>

                {/* 01 Services */}
                <FormStep no="01" title="What can we help with?" hint="Pick as many as you like.">
                  <div className="flex flex-wrap gap-2">
                    {CONTACT_SERVICES.map((service) => (
                      <Chip
                        key={service}
                        type="checkbox"
                        name="services"
                        value={service}
                        checked={form.services.includes(service)}
                        onChange={() => toggleService(service)}
                      >
                        {service}
                      </Chip>
                    ))}
                  </div>
                </FormStep>

                {/* 02 About you */}
                <FormStep no="02" title="Who are we talking to?">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-7">
                    <Field
                      id="name"
                      label="Your name"
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      error={errorFor("name")}
                      maxLength={80}
                    />
                    <Field
                      id="email"
                      label="Email address"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      error={errorFor("email")}
                      maxLength={120}
                    />
                    <Field
                      id="company"
                      label="Company"
                      optional
                      autoComplete="organization"
                      value={form.company}
                      onChange={(e) => update("company", e.target.value)}
                      maxLength={120}
                    />
                    <Field
                      id="phone"
                      label="Phone"
                      optional
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      error={errorFor("phone")}
                      maxLength={30}
                    />
                  </div>
                </FormStep>

                {/* 03 Budget & timeline */}
                <FormStep no="03" title="Budget & timeline" hint="Rough is fine. It helps us suggest the right scope.">
                  <div className="space-y-5">
                    <div>
                      <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#111111]/45 mb-2.5">
                        Budget
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {CONTACT_BUDGETS.map((b) => (
                          <Chip
                            key={b}
                            type="radio"
                            name="budget"
                            value={b}
                            checked={form.budget === b}
                            onChange={() => update("budget", b)}
                          >
                            {b}
                          </Chip>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#111111]/45 mb-2.5">
                        Timeline
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {CONTACT_TIMELINES.map((t) => (
                          <Chip
                            key={t}
                            type="radio"
                            name="timeline"
                            value={t}
                            checked={form.timeline === t}
                            onChange={() => update("timeline", t)}
                          >
                            {t}
                          </Chip>
                        ))}
                      </div>
                    </div>
                  </div>
                </FormStep>

                {/* 04 Message */}
                <FormStep no="04" title="Tell us about the project">
                  <Field
                    id="message"
                    label="What are you building, and what does success look like?"
                    textarea
                    rows={5}
                    value={form.message}
                    onChange={(e) => update("message", e.target.value.slice(0, MESSAGE_MAX))}
                    onKeyDown={(e) => {
                      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
                        e.preventDefault();
                        e.currentTarget.form?.requestSubmit();
                      }
                    }}
                    error={errorFor("message")}
                  />
                  <div className="mt-2 flex justify-between text-[10px] font-mono uppercase tracking-widest text-[#111111]/40">
                    <span className="hidden sm:inline">Ctrl / ⌘ + Enter to send</span>
                    <span className={form.message.length > MESSAGE_MAX * 0.9 ? "text-[#111111]" : ""}>
                      {form.message.length} / {MESSAGE_MAX}
                    </span>
                  </div>
                </FormStep>

                {/* Status + submit */}
                <div className="space-y-4 pt-2">
                  {state.status === "error" && state.message && (
                    <p
                      key={state.at}
                      role="alert"
                      className="contact-shake rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-sm font-semibold text-red-600"
                    >
                      {state.message}
                      {!state.errors || Object.keys(state.errors).length === 0 ? (
                        <>
                          {" "}
                          <a href={`mailto:${growooraContact.email}`} className="underline">
                            {growooraContact.email}
                          </a>
                        </>
                      ) : null}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#111111]/55 max-w-xs leading-relaxed">
                      We reply within 24 hours. Your details stay with us and are never shared.
                    </p>
                    <SubmitButton pending={pending} />
                  </div>
                </div>
              </form>
            )}
          </div>

          {/* ---------------------- Live brief + channels ---------------------- */}
          {/* Pinned just below the navbar while the form scrolls. If the column is taller
              than the screen, the contact card is cut off until the form ends; then
              the whole column scrolls up with the form and the card comes into view. */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <div className="contact-rise" style={{ animationDelay: "0.6s" }}>
              <LiveBrief form={form} pending={pending} refId={sent ? state.ref : null} />
            </div>
            <div className="contact-rise" style={{ animationDelay: "0.75s" }}>
              <Channels />
            </div>
          </aside>
        </div>
      </section>

      {/* Marquee strip */}
      <div className="border-y border-black/10 bg-[#111111] py-4 overflow-hidden">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
              {[...MARQUEE, ...MARQUEE].map((word, i) => (
                <span
                  key={`${copy}-${i}`}
                  className="flex items-center gap-6 pr-6 text-2xl sm:text-4xl font-extrabold tracking-[-0.03em] text-white"
                >
                  {word}
                  <span className="w-2.5 h-2.5 rounded-full bg-[#8FE63B]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ Hero ------------------------------ */

function ContactHero() {
  const lineOne = ["Let's", "talk", "about"];
  const lineTwo = ["what's", "next."];

  return (
    <section className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-32 sm:pt-40 pb-12 sm:pb-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-8">
          {/* <div
            className="contact-rise inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-black/10 text-[11px] font-mono font-semibold text-[#111111]/75 mb-7"
            style={{ animationDelay: "0.05s" }}
          >
            <span className="relative flex w-2 h-2">
              <span className="absolute inset-0 rounded-full bg-[#8FE63B] animate-ping" />
              <span className="relative w-2 h-2 rounded-full bg-[#8FE63B]" />
            </span>
            Taking on new projects
          </div> */}

          <h1 className="text-[2.6rem] sm:text-6xl lg:text-[5.5rem] font-extrabold tracking-[-0.045em] leading-[0.98] text-[#111111]">
            <span className="block overflow-hidden pb-1">
              {lineOne.map((w, i) => (
                <React.Fragment key={w}>
                  <span className="contact-word" style={{ animationDelay: `${0.1 + i * 0.08}s` }}>
                    {w}
                  </span>{" "}
                </React.Fragment>
              ))}
            </span>
            <span className="block overflow-hidden pb-3">
              {lineTwo.map((w, i) => (
                <React.Fragment key={w}>
                  <span
                    className={`contact-word ${i === 1 ? "relative text-[#111111]" : ""}`}
                    style={{ animationDelay: `${0.34 + i * 0.08}s` }}
                  >
                    {w}
                    {i === 1 && (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 300 24"
                        preserveAspectRatio="none"
                        className="absolute left-0 -bottom-1 w-full h-[0.22em] overflow-visible"
                      >
                        <path
                          d="M4 16 C 60 4, 120 4, 170 12 S 260 22, 296 8"
                          fill="none"
                          stroke="#8FE63B"
                          strokeWidth="10"
                          strokeLinecap="round"
                          pathLength="1"
                          strokeDasharray="1"
                          strokeDashoffset="1"
                          className="contact-draw"
                          style={{ animationDelay: "0.9s", animationDuration: "0.9s" }}
                        />
                      </svg>
                    )}
                  </span>{" "}
                </React.Fragment>
              ))}
            </span>
          </h1>

          <p
            className="contact-rise mt-6 max-w-lg text-sm sm:text-base text-[#111111]/65 leading-relaxed"
            style={{ animationDelay: "0.5s" }}
          >
            {growooraContact.paragraphs[1]} Fill in the brief below. It takes about two minutes, and
            you&apos;ll hear from a real person within 24 hours.
          </p>
        </div>

        <div className="lg:col-span-4 contact-rise" style={{ animationDelay: "0.6s" }}>
          <StudioClock />
        </div>
      </div>
    </section>
  );
}

function StudioClock() {
  const [now, setNow] = useState(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    const id = setInterval(tick, 1000);
    const first = setTimeout(tick, 0);
    return () => {
      clearInterval(id);
      clearTimeout(first);
    };
  }, []);

  const parts = now
    ? new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      })
        .format(now)
        .split(":")
    : ["--", "--", "--"];

  return (
    <div className="rounded-[26px] bg-[#121313] text-white p-6 border border-white/10 shadow-xl">
      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-white/50">
        <span>Studio time · IST</span>
        <span className="inline-flex items-center gap-1.5 text-[#8FE63B]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#8FE63B] animate-pulse" />
          Live
        </span>
      </div>
      <p className="mt-3 font-mono text-4xl sm:text-5xl font-bold tracking-tight tabular-nums">
        {parts[0]}
        <span className="contact-caret text-[#8FE63B]">:</span>
        {parts[1]}
        <span className="text-white/35 text-2xl sm:text-3xl ml-1">{parts[2]}</span>
      </p>
      <p className="mt-3 text-xs text-white/60 leading-relaxed">
        Our studio is in India. Send a brief at any hour and we reply within{" "}
        <span className="text-white font-semibold">24 hours</span>.
      </p>
    </div>
  );
}

/* --------------------------- Form pieces --------------------------- */

function FormStep({ no, title, hint, children }) {
  return (
    <fieldset className="space-y-4">
      <legend className="flex items-baseline gap-3 mb-4">
        <span className="text-[11px] font-mono font-bold text-[#20A85A]">{no}</span>
        <span className="text-lg sm:text-xl font-extrabold tracking-[-0.02em] text-[#111111]">
          {title}
        </span>
      </legend>
      {hint && <p className="-mt-2 text-xs text-[#111111]/50">{hint}</p>}
      {children}
    </fieldset>
  );
}

function Field({ id, label, optional, error, textarea, ...props }) {
  const Tag = textarea ? "textarea" : "input";
  return (
    <div>
      {/* Input, label and underline share this box; the error sits outside it */}
      <div className="relative">
        <Tag
          id={id}
          name={id}
          placeholder=" "
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`peer block w-full bg-transparent border-0 border-b-2 px-0 pt-6 pb-2 text-[15px] font-semibold text-[#111111] outline-none placeholder-transparent transition-colors ${
            error ? "border-red-400" : "border-black/10 hover:border-black/25"
          } ${textarea ? "resize-none leading-relaxed min-h-[150px]" : ""}`}
          {...props}
        />
        <label
          htmlFor={id}
          className="pointer-events-none absolute left-0 top-6 text-[15px] font-medium text-[#111111]/45 transition-all duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] peer-focus:top-0 peer-focus:text-[10px] peer-focus:font-mono peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-widest peer-focus:text-[#111111] peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-mono peer-[:not(:placeholder-shown)]:font-bold peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-widest peer-[:not(:placeholder-shown)]:text-[#111111]/60"
        >
          {label}
          {optional && <span className="ml-1.5 normal-case tracking-normal font-sans font-medium opacity-60">(optional)</span>}
        </label>
        {/* Animated focus underline */}
        <span
          className={`pointer-events-none absolute left-0 bottom-0 h-0.5 w-full origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] peer-focus:scale-x-100 ${
            error ? "bg-red-400" : "bg-[#8FE63B]"
          }`}
        />
      </div>
      {error && (
        <p id={`${id}-error`} className="contact-pop mt-1.5 text-xs font-semibold text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

function Chip({ children, checked, ...inputProps }) {
  return (
    <label
      className={`group relative inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-semibold cursor-pointer select-none transition-all duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#8FE63B] has-[:focus-visible]:ring-offset-2 active:scale-95 ${
        checked
          ? "bg-[#111111] border-[#111111] text-white shadow-[0_6px_16px_rgba(0,0,0,0.15)]"
          : "bg-white border-black/12 text-[#111111]/75 hover:border-black/40 hover:text-[#111111]"
      }`}
    >
      <input className="sr-only" checked={checked} {...inputProps} />
      <span
        className={`flex items-center justify-center rounded-full bg-[#8FE63B] text-[#111111] transition-all duration-300 ${
          checked ? "w-4 h-4 opacity-100" : "w-0 h-4 opacity-0 -mr-2"
        }`}
      >
        <Check className="w-2.5 h-2.5" strokeWidth={4} />
      </span>
      {children}
    </label>
  );
}

function SubmitButton({ pending }) {
  const btnRef = useRef(null);
  const innerRef = useRef(null);
  const magnetic = useMagnetic([
    { ref: btnRef, x: 0.25, y: 0.35 },
    { ref: innerRef, x: 0.1, y: 0.12 },
  ]);

  return (
    <button
      ref={btnRef}
      type="submit"
      disabled={pending}
      data-cursor={pending ? undefined : "SEND IT"}
      {...magnetic}
      className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-[#111111] text-white pl-7 pr-2 py-2 text-sm font-bold shadow-[0_12px_30px_rgba(0,0,0,0.2)] transition-[background-color,box-shadow,scale] duration-300 hover:shadow-[0_16px_40px_rgba(143,230,59,0.35)] active:scale-95 disabled:cursor-wait w-full sm:w-auto"
    >
      {/* Hover fill */}
      <span className="absolute inset-0 rounded-full bg-[#8FE63B] scale-x-0 origin-left transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-x-100 group-disabled:scale-x-0" />
      {/* Pending sweep */}
      {pending && (
        <span className="absolute inset-0 overflow-hidden rounded-full">
          <span className="contact-sweep absolute inset-y-0 w-full bg-gradient-to-r from-transparent via-[#8FE63B]/45 to-transparent" />
        </span>
      )}

      <span ref={innerRef} className="relative flex items-center gap-3">
        <span className="relative h-5 overflow-hidden">
          <span
            className={`flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
              pending ? "-translate-y-1/2" : ""
            }`}
          >
            <span className="h-5 leading-5 group-hover:text-[#111111] transition-colors duration-300">
              Send my brief
            </span>
            <span className="h-5 leading-5">Sending…</span>
          </span>
        </span>
        <span className="w-9 h-9 rounded-full bg-[#8FE63B] text-[#111111] flex items-center justify-center transition-all duration-500 group-hover:bg-[#111111] group-hover:text-[#8FE63B] group-hover:rotate-45 group-disabled:rotate-0 group-disabled:bg-[#8FE63B] group-disabled:text-[#111111]">
          {pending ? (
            <span className="w-4 h-4 rounded-full border-2 border-[#111111] border-t-transparent animate-spin" />
          ) : (
            <ArrowUpRight className="w-4 h-4" />
          )}
        </span>
      </span>
    </button>
  );
}

/* --------------------------- Success state --------------------------- */

function SuccessPanel({ name, refId, onReset }) {
  const firstName = name.trim().split(/\s+/)[0] || "there";
  const next = [
    ["We read it properly", "A real person goes through your brief and replies within 24 hours."],
    ["A free discovery call", "We talk through your goals, users and constraints."],
    ["A clear proposal", "Scope, timeline and cost, with no surprises later."],
  ];

  return (
    <div role="status" className="p-6 sm:p-10 min-h-[640px] flex flex-col">
      <div className="relative w-24 h-24 mx-auto sm:mx-0 mt-4">
        {BURST.map((p, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={`contact-burst absolute left-1/2 top-1/2 -ml-1 -mt-1 rounded-full ${
              p.green ? "bg-[#8FE63B]" : "bg-[#111111]"
            }`}
            style={{
              width: p.size,
              height: p.size,
              "--tx": p.tx,
              "--ty": p.ty,
              animationDelay: "0.45s",
            }}
          />
        ))}
        <svg viewBox="0 0 96 96" className="relative w-24 h-24">
          <circle cx="48" cy="48" r="46" fill="#8FE63B" className="contact-pop" />
          <circle
            cx="48"
            cy="48"
            r="44"
            fill="none"
            stroke="#111111"
            strokeWidth="3"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset="1"
            className="contact-draw"
            style={{ animationDelay: "0.1s" }}
          />
          <path
            d="M30 49 L43 62 L67 36"
            fill="none"
            stroke="#111111"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset="1"
            className="contact-draw"
            style={{ animationDelay: "0.5s", animationDuration: "0.45s" }}
          />
        </svg>
      </div>

      <div className="contact-rise mt-8 text-center sm:text-left" style={{ animationDelay: "0.6s" }}>
        <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#20A85A]">
          Brief received · {refId}
        </p>
        <h2 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-[-0.04em] leading-[1.02] text-[#111111]">
          Thanks, {firstName}.
          <br />
          We&apos;re on it.
        </h2>
        <p className="mt-4 text-sm text-[#111111]/60 max-w-md mx-auto sm:mx-0 leading-relaxed">
          Expect a reply in your inbox within 24 hours. Need us sooner? Call{" "}
          <a href={growooraContact.phoneHref} className="font-semibold text-[#111111] underline underline-offset-2">
            {growooraContact.phone}
          </a>
          .
        </p>
      </div>

      <ol className="mt-10 space-y-3">
        {next.map(([title, text], i) => (
          <li
            key={title}
            className="contact-rise flex gap-4 rounded-2xl bg-[#F4F4F0] p-4"
            style={{ animationDelay: `${0.8 + i * 0.12}s` }}
          >
            <span className="shrink-0 w-8 h-8 rounded-full bg-[#111111] text-[#8FE63B] text-[11px] font-mono font-bold flex items-center justify-center">
              0{i + 1}
            </span>
            <span>
              <span className="block text-sm font-bold text-[#111111]">{title}</span>
              <span className="block text-xs text-[#111111]/55 mt-0.5">{text}</span>
            </span>
          </li>
        ))}
      </ol>

      <div
        className="contact-rise mt-auto pt-10 flex flex-wrap items-center justify-center sm:justify-start gap-3"
        style={{ animationDelay: "1.2s" }}
      >
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111111] text-white text-xs font-bold hover:bg-black/80 transition-colors"
        >
          Send another brief
        </button>
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold text-[#111111] hover:text-[#20A85A] transition-colors"
        >
          Explore our services <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}

/* ---------------------------- Live brief ---------------------------- */

function barcode(seed) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Array.from({ length: 42 }, (_, i) => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return { w: 1 + (Math.abs(h + i) % 3), gap: Math.abs(h >> 3) % 2 === 0 };
  });
}

function BriefRow({ label, value, placeholder }) {
  return (
    <div className="flex gap-4 py-2.5 border-b border-dashed border-white/12 last:border-0">
      <span className="w-20 shrink-0 text-[10px] font-mono uppercase tracking-widest text-white/40 pt-0.5">
        {label}
      </span>
      <span key={value ? "filled" : "empty"} className={`contact-pop text-sm font-semibold break-words min-w-0 ${value ? "text-white" : "text-white/25"}`}>
        {value || placeholder}
      </span>
    </div>
  );
}

function LiveBrief({ form, pending, refId }) {
  const bars = barcode(`${form.name}|${form.email}|${form.services.join()}`);
  const excerpt =
    form.message.length > 150 ? `${form.message.slice(0, 150).trimEnd()}…` : form.message;

  return (
    <div className="relative">
      <div className="relative rounded-[26px] bg-[#121313] text-white border border-white/10 shadow-2xl overflow-hidden">
        {/* Scan line while sending */}
        {pending && (
          <span className="contact-scan pointer-events-none absolute left-0 right-0 h-16 -translate-y-1/2 bg-gradient-to-b from-transparent via-[#8FE63B]/25 to-transparent z-10" />
        )}

        <div className="p-6 pb-5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#8FE63B]">
              Project brief
            </span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-white/40">
              No. {refId || "GRW-·····"}
            </span>
          </div>
          <p className="mt-1 text-[11px] text-white/45">Fills in as you type.</p>

          <div className="mt-5">
            <BriefRow label="From" value={form.name.trim()} placeholder="Your name" />
            <BriefRow label="Company" value={form.company.trim()} placeholder="—" />
            <div className="flex gap-4 py-2.5 border-b border-dashed border-white/12">
              <span className="w-20 shrink-0 text-[10px] font-mono uppercase tracking-widest text-white/40 pt-1">
                Needs
              </span>
              <span className="flex flex-wrap gap-1.5 min-w-0">
                {form.services.length ? (
                  form.services.map((s) => (
                    <span
                      key={s}
                      className="contact-pop px-2 py-0.5 rounded-full bg-[#8FE63B] text-[#111111] text-[11px] font-bold"
                    >
                      {s}
                    </span>
                  ))
                ) : (
                  <span className="text-sm font-semibold text-white/25">Pick a service</span>
                )}
              </span>
            </div>
            <BriefRow label="Budget" value={form.budget} placeholder="—" />
            <BriefRow label="Timeline" value={form.timeline} placeholder="—" />
          </div>

          <div className="mt-4 rounded-2xl bg-white/[0.04] border border-white/10 p-4 min-h-[92px]">
            <p className="text-[10px] font-mono uppercase tracking-widest text-white/40 mb-1.5">Note</p>
            <p className="text-[13px] leading-relaxed text-white/80 break-words">
              {excerpt || <span className="text-white/25">Your idea goes here</span>}
              {!refId && <span className="contact-caret inline-block w-[2px] h-[1em] -mb-[2px] ml-0.5 bg-[#8FE63B]" />}
            </p>
          </div>
        </div>

        {/* Perforation */}
        <div className="relative h-6">
          <span className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-[#F4F4F0]" />
          <span className="absolute -right-3 top-0 w-6 h-6 rounded-full bg-[#F4F4F0]" />
          <span className="absolute left-5 right-5 top-1/2 border-t-2 border-dashed border-white/15" />
        </div>

        {/* Barcode */}
        <div className="px-6 pb-6 pt-1 flex items-end justify-between gap-4">
          <div className="flex items-end h-10 gap-[2px]" aria-hidden="true">
            {bars.map((b, i) => (
              <span
                key={i}
                className={`h-full transition-all duration-500 ${b.gap ? "bg-white/85" : "bg-white/30"}`}
                style={{ width: b.w }}
              />
            ))}
          </div>
          <span className="text-[9px] font-mono uppercase tracking-widest text-white/35 text-right leading-relaxed">
            growoora
            <br />
            studio
          </span>
        </div>

        {/* Received stamp */}
        {refId && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-20">
            <span className="contact-stamp px-6 py-2 rounded-xl border-4 border-[#8FE63B] text-[#8FE63B] text-3xl font-extrabold tracking-[0.12em] uppercase bg-[#121313]/80 backdrop-blur-[2px]">
              Received
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

/* ----------------------------- Channels ----------------------------- */

function Channels() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(growooraContact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${growooraContact.email}`;
    }
  };

  return (
    <div className="rounded-[26px] bg-white border border-black/10 p-2">
      <p className="px-4 pt-3 pb-2 text-[10px] font-mono font-bold uppercase tracking-widest text-[#111111]/45">
        Prefer to reach out directly?
      </p>

      <div className="group flex items-center gap-3 rounded-2xl px-4 py-3 hover:bg-[#F4F4F0] transition-colors">
        <span className="w-9 h-9 rounded-full bg-[#111111] text-[#8FE63B] flex items-center justify-center shrink-0">
          <Mail className="w-4 h-4" />
        </span>
        <a href={`mailto:${growooraContact.email}`} className="flex-1 min-w-0">
          <span className="block text-[10px] font-mono uppercase tracking-widest text-[#111111]/45">Email</span>
          <span className="block text-sm font-bold text-[#111111] truncate">{growooraContact.email}</span>
        </a>
        <button
          type="button"
          onClick={copyEmail}
          aria-label="Copy email address"
          className={`relative w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
            copied ? "bg-[#8FE63B] text-[#111111] scale-110" : "bg-black/5 text-[#111111]/70 hover:bg-black/10"
          }`}
        >
          {copied ? <Check className="w-4 h-4 contact-pop" /> : <Copy className="w-3.5 h-3.5" />}
          <span
            className={`absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#111111] px-2.5 py-1 text-[10px] font-bold text-white transition-all duration-300 ${
              copied ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"
            }`}
            aria-live="polite"
          >
            {copied ? "Copied!" : ""}
          </span>
        </button>
      </div>

      <a
        href={growooraContact.phoneHref}
        className="group flex items-center gap-3 rounded-2xl px-4 py-3 hover:bg-[#F4F4F0] transition-colors"
      >
        <span className="w-9 h-9 rounded-full bg-[#111111] text-[#8FE63B] flex items-center justify-center shrink-0">
          <Phone className="w-4 h-4" />
        </span>
        <span className="flex-1">
          <span className="block text-[10px] font-mono uppercase tracking-widest text-[#111111]/45">Call</span>
          <span className="block text-sm font-bold text-[#111111]">{growooraContact.phone}</span>
        </span>
        <ArrowUpRight className="w-4 h-4 text-[#111111]/40 transition-all duration-300 group-hover:text-[#111111] group-hover:rotate-45" />
      </a>

      <a
        href={growooraContact.websiteUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-3 rounded-2xl px-4 py-3 hover:bg-[#F4F4F0] transition-colors"
      >
        <span className="w-9 h-9 rounded-full bg-[#111111] text-[#8FE63B] flex items-center justify-center shrink-0">
          <Globe className="w-4 h-4" />
        </span>
        <span className="flex-1">
          <span className="block text-[10px] font-mono uppercase tracking-widest text-[#111111]/45">Website</span>
          <span className="block text-sm font-bold text-[#111111]">{growooraContact.website}</span>
        </span>
        <ArrowUpRight className="w-4 h-4 text-[#111111]/40 transition-all duration-300 group-hover:text-[#111111] group-hover:rotate-45" />
      </a>
    </div>
  );
}
