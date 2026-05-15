"use client";

import { useState, type FormEvent } from "react";

type ContactFormProps = {
  contactEmail: string;
};

export function ContactForm({ contactEmail }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [hint, setHint] = useState<string | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const subject = encodeURIComponent(`Inbound from ${name.trim() || "website"}`);
    const body = encodeURIComponent(
      ["Hi DigitalSphere,", "", message.trim(), "", "---", `Name: ${name.trim()}`, `Reply-to: ${email.trim()}`].join("\n"),
    );
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    setHint(
      "Your mail app should open with this message. If it did not, use the email button above or paste into your client manually.",
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mt-10 grid gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 md:p-7"
      noValidate
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">Structured note</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-[13px] text-zinc-400">
          <span className="text-zinc-500">Name</span>
          <input
            name="name"
            autoComplete="name"
            value={name}
            onChange={(ev) => setName(ev.target.value)}
            className="rounded-lg border border-white/[0.1] bg-[#0a0616]/80 px-3 py-2.5 text-zinc-100 outline-none transition placeholder:text-zinc-600 focus:border-teal-400/35 focus:ring-2 focus:ring-teal-400/20"
            placeholder="Alex Chen"
          />
        </label>
        <label className="grid gap-1.5 text-[13px] text-zinc-400">
          <span className="text-zinc-500">Reply-to email</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(ev) => setEmail(ev.target.value)}
            className="rounded-lg border border-white/[0.1] bg-[#0a0616]/80 px-3 py-2.5 text-zinc-100 outline-none transition placeholder:text-zinc-600 focus:border-teal-400/35 focus:ring-2 focus:ring-teal-400/20"
            placeholder="you@company.com"
          />
        </label>
      </div>
      <label className="grid gap-1.5 text-[13px] text-zinc-400">
        <span className="text-zinc-500">What should we transform?</span>
        <textarea
          name="message"
          required
          rows={4}
          value={message}
          onChange={(ev) => setMessage(ev.target.value)}
          className="resize-y rounded-lg border border-white/[0.1] bg-[#0a0616]/80 px-3 py-2.5 text-zinc-100 outline-none transition placeholder:text-zinc-600 focus:border-teal-400/35 focus:ring-2 focus:ring-teal-400/20"
          placeholder="Goals, constraints, links, timeline—anything that helps us respond with fit and phases."
        />
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-teal-500 to-emerald-500 px-6 py-3 text-sm font-semibold text-zinc-950 shadow-lg transition hover:brightness-[1.06] active:scale-[0.98]"
        >
          Open mail with this note
        </button>
        <p className="text-[12px] text-zinc-600">Uses your default mail client — no data stored on our servers.</p>
      </div>
      {hint ? <p className="text-[12px] text-zinc-500">{hint}</p> : null}
    </form>
  );
}
