"use client";

import { useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) {
      setState("error");
      setMsg("Enter a valid email");
      return;
    }
    setState("loading");
    try {
      const r = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Failed");
      setState("done");
      setMsg("You're in! Fresh templates coming your way.");
      setEmail("");
    } catch (err: unknown) {
      setState("error");
      setMsg(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  if (state === "done")
    return (
      <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-[13.5px] text-emerald-300">
        <Check className="h-4 w-4" /> {msg}
      </div>
    );

  return (
    <form onSubmit={submit} className="mt-4">
      <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] p-1.5 pl-4">
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          type="email"
          aria-label="Email for newsletter"
          className="w-full bg-transparent text-sm text-white placeholder:text-[#71717A] focus:outline-none"
        />
        <button
          disabled={state === "loading"}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-r from-[#FF4FA3] to-[#A78BFA] text-white transition hover:brightness-110 disabled:opacity-60"
          aria-label="Subscribe"
        >
          {state === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
        </button>
      </div>
      {state === "error" && <p className="mt-2 text-[12.5px] text-rose-300">{msg}</p>}
    </form>
  );
}
