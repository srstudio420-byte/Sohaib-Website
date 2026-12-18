"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { personal } from "@/data/personal";
import { skills } from "@/data/skills";
import { cn } from "@/lib/utils";

type Fields = { name: string; email: string; projectType: string; message: string; website: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "not-configured" }
  | { kind: "error"; message: string };

const projectTypes = [...skills.map((s) => s.title), "Brand Identity", "Other"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!EMAIL_RE.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (!f.projectType) e.projectType = "Please choose a project type.";
  if (f.message.trim().length < 20) e.message = "Please tell me a little more (at least 20 characters).";
  if (f.message.length > 5000) e.message = "Please keep the message under 5000 characters.";
  return e;
}

export default function ContactForm() {
  const [fields, setFields] = useState<Fields>({ name: "", email: "", projectType: "", message: "", website: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const next = { ...fields, [k]: e.target.value };
    setFields(next);
    if (touched[k]) setErrors(validate(next));
  };
  const blur = (k: keyof Fields) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validate(fields));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(fields);
    setErrors(errs);
    setTouched({ name: true, email: true, projectType: true, message: true });
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      if (res.ok) {
        setStatus({ kind: "sent" });
        setFields({ name: "", email: "", projectType: "", message: "", website: "" });
        setTouched({});
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { error?: string; message?: string };
      if (data.error === "not_configured") setStatus({ kind: "not-configured" });
      else setStatus({ kind: "error", message: data.message || "Something went wrong. Please try again or email me directly." });
    } catch {
      setStatus({ kind: "error", message: "Network error. Please try again or email me directly." });
    }
  };

  const mailto = `mailto:${personal.email}?subject=${encodeURIComponent(
    `New project enquiry${fields.projectType ? ` — ${fields.projectType}` : ""}`,
  )}&body=${encodeURIComponent(`${fields.message}\n\n${fields.name}${fields.email ? ` (${fields.email})` : ""}`)}`;

  const field = "w-full border-0 border-b bg-transparent px-0 py-4 text-lg text-white placeholder:text-ash focus:outline-none focus:ring-0 transition-colors duration-300";
  const border = (k: keyof Fields) => (errors[k] && touched[k] ? "border-white" : "border-graphite focus:border-white");

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-10" aria-describedby="form-status">
      <div className="grid gap-10 md:grid-cols-2">
        <Field id="name" label="Name" error={touched.name ? errors.name : undefined}>
          <input id="f-name" name="name" autoComplete="name" value={fields.name} onChange={set("name")} onBlur={blur("name")} placeholder="Your name" className={cn(field, border("name"))} aria-invalid={!!(touched.name && errors.name)} aria-describedby="e-name" />
        </Field>
        <Field id="email" label="Email" error={touched.email ? errors.email : undefined}>
          <input id="f-email" name="email" type="email" autoComplete="email" value={fields.email} onChange={set("email")} onBlur={blur("email")} placeholder="you@example.com" className={cn(field, border("email"))} aria-invalid={!!(touched.email && errors.email)} aria-describedby="e-email" />
        </Field>
      </div>
      <Field id="projectType" label="Project type" error={touched.projectType ? errors.projectType : undefined}>
        <select id="f-projectType" name="projectType" value={fields.projectType} onChange={set("projectType")} onBlur={blur("projectType")} className={cn(field, border("projectType"), "cursor-pointer appearance-none bg-black", !fields.projectType && "text-ash")} aria-invalid={!!(touched.projectType && errors.projectType)} aria-describedby="e-projectType">
          <option value="" disabled>
            Select a project type
          </option>
          {projectTypes.map((t) => (
            <option key={t} value={t} className="bg-black text-white">
              {t}
            </option>
          ))}
        </select>
      </Field>
      <Field id="message" label="Message" error={touched.message ? errors.message : undefined}>
        <textarea id="f-message" name="message" rows={5} value={fields.message} onChange={set("message")} onBlur={blur("message")} placeholder="Tell me about the project, timeline and goals" className={cn(field, border("message"), "resize-none")} aria-invalid={!!(touched.message && errors.message)} aria-describedby="e-message" />
      </Field>
      {/* honeypot */}
      <input type="text" name="website" value={fields.website} onChange={set("website")} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className="group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-white px-9 text-[12px] font-medium uppercase tracking-[0.18em] text-black transition-colors duration-500 hover:bg-mist disabled:opacity-60"
        >
          {status.kind === "sending" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Sending
            </>
          ) : (
            <>
              Send Message
              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </>
          )}
        </button>
        <p className="text-[13px] text-ash">
          Prefer email?{" "}
          <a href={`mailto:${personal.email}`} className="text-white underline-offset-4 hover:underline">
            {personal.email}
          </a>
        </p>
      </div>

      <div id="form-status" aria-live="polite">
        <AnimatePresence mode="wait">
          {status.kind === "sent" && (
            <Notice key="sent" title="Message sent.">Thank you. I will get back to you soon.</Notice>
          )}
          {status.kind === "not-configured" && (
            <Notice key="nc" title="Your message was not sent.">
              The contact form is not connected to an inbox yet. Please{" "}
              <a href={mailto} className="text-white underline underline-offset-4">
                send it by email instead
              </a>{" "}
              — your text will be copied into the email.
            </Notice>
          )}
          {status.kind === "error" && (
            <Notice key="err" title="Your message was not sent.">
              {status.message}{" "}
              <a href={mailto} className="text-white underline underline-offset-4">
                Email instead
              </a>
            </Notice>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={`f-${id}`} className="eyebrow block">
        {label} <span aria-hidden>*</span>
      </label>
      {children}
      <p id={`e-${id}`} className={cn("mt-2 min-h-[1.25rem] text-[13px] text-white transition-opacity", error ? "opacity-100" : "opacity-0")}>
        {error ? `— ${error}` : ""}
      </p>
    </div>
  );
}

function Notice({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="border border-graphite bg-coal p-6"
      role="status"
    >
      <p className="font-medium text-white">{title}</p>
      <p className="mt-2 text-[14px] leading-relaxed text-mist">{children}</p>
    </motion.div>
  );
}
