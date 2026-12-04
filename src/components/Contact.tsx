"use client";

import { useState } from "react";

const field =
  "w-full rounded-lg border border-line bg-card px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-accent";

export default function Contact() {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) return setMsg({ ok: false, text: json.error ?? "Something went wrong." });
      setMsg({ ok: true, text: "Thanks! Your message has been sent. I'll get back to you soon." });
      form.reset();
    } catch {
      setMsg({ ok: false, text: "Network error. Please try again." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="mb-3 text-3xl font-bold">Contact <span className="text-accent">Me</span></h2>
      <p className="mb-8 text-mute">Have a project or opportunity in mind? Send me a message and I&apos;ll reply soon.</p>
      <form onSubmit={onSubmit} className="grid max-w-2xl gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <input name="name" required maxLength={80} placeholder="Your name" className={field} />
          <input name="email" type="email" required maxLength={120} placeholder="Your email" className={field} />
        </div>
        <textarea name="message" required minLength={5} maxLength={2000} placeholder="Your message" className={`${field} min-h-[150px] resize-y`} />
        {/* honeypot: hidden from humans */}
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        <button disabled={busy} className="self-start rounded-full border-2 border-accent bg-accent px-8 py-2.5 font-semibold text-bg shadow-[0_0_10px_#7cf03d] transition hover:bg-transparent hover:text-accent hover:shadow-none disabled:opacity-60">
          {busy ? "Sending…" : "Send Message"}
        </button>
        {msg && <p className={msg.ok ? "text-accent" : "text-red-400"}>{msg.text}</p>}
      </form>
    </section>
  );
}
