"use client";

import { useState } from "react";
import { Loader2, CheckCircle2 } from "lucide-react";
import { useToast } from "./Toast";

export default function ContactForm() {
  const toast = useToast();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Failed");
      setDone(true);
      toast("Message sent! We'll reply soon ✦");
    } catch (err: unknown) {
      toast(err instanceof Error ? err.message : "Failed to send", "err");
    } finally {
      setLoading(false);
    }
  }

  if (done)
    return (
      <div className="grid place-items-center rounded-3xl border border-emerald-400/20 bg-emerald-400/[0.06] p-10 text-center">
        <CheckCircle2 className="h-10 w-10 text-emerald-400" />
        <p className="font-display mt-3 text-xl font-bold">Message received!</p>
        <p className="mt-1 max-w-xs text-sm text-[#A1A1AA]">Thanks for reaching out — we usually reply within 2–3 days.</p>
      </div>
    );

  const input = "w-full rounded-xl border border-white/10 bg-[#09090F] px-4 py-3 text-[14px] text-white placeholder:text-[#71717A] focus:border-[#FF4FA3]/50 focus:outline-none";

  return (
    <form onSubmit={submit} className="rounded-3xl border border-white/[0.08] bg-[#11111B] p-6">
      <div className="grid gap-3 sm:grid-cols-2">
        <input className={input} placeholder="Your name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required aria-label="Name" />
        <input className={input} placeholder="Email *" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required aria-label="Email" />
      </div>
      <input className={`${input} mt-3`} placeholder="Subject (e.g. Request: birthday beat-sync)" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} aria-label="Subject" />
      <textarea className={`${input} mt-3 min-h-[140px] resize-y`} placeholder="Your message… *" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required aria-label="Message" />
      <button disabled={loading} className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF4FA3] to-[#A78BFA] py-3.5 text-[15px] font-bold text-white transition hover:brightness-110 disabled:opacity-60">
        {loading && <Loader2 className="h-4 w-4 animate-spin" />} {loading ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
