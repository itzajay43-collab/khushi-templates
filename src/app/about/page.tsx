import Link from "next/link";
import type { Metadata } from "next";
import { HeartHandshake, Scissors, Sparkles, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Khushi – Khushi Templates",
  description: "Khushi Templates is a free creative destination for CapCut & VN lovers. Edit your moments, create your style.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 pb-10 pt-10 sm:px-6">
      <p className="text-[11.5px] font-bold uppercase tracking-[0.24em] text-[#FF8AC2]">Our story</p>
      <h1 className="font-display mt-2 text-[clamp(2rem,5vw,3rem)] font-bold leading-tight">
        About <span className="text-gradient">Khushi</span>
      </h1>
      <p className="mt-4 text-[15.5px] leading-relaxed text-[#D4D4D8]">
        <strong className="text-white">KHUSHI TEMPLATES — Edit Your Moments. Create Your Style.</strong>
        <br />
        We&apos;re a creative destination for people who love making beautiful videos. No paywalls, no sign-ups, no
        locked content — just carefully selected CapCut & VN templates you can preview and use in seconds.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          { icon: Sparkles, t: "Curated, not crowded", d: "A small team hand-picks trending, aesthetic & cinematic edits so you never scroll junk." },
          { icon: Scissors, t: "Made for mobile", d: "Every page is mobile-first. Two-tap journey: preview → open in CapCut or VN → export." },
          { icon: HeartHandshake, t: "Free forever", d: "No premium tier. No subscriptions. If it's on Khushi Templates, it's free." },
        ].map((c) => (
          <div key={c.t} className="rounded-2xl border border-white/[0.08] bg-[#11111B] p-5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#FF4FA3] to-[#A78BFA] text-white">
              <c.icon className="h-5 w-5" />
            </span>
            <p className="font-display mt-3 font-bold">{c.t}</p>
            <p className="mt-1 text-[13.5px] leading-relaxed text-[#A1A1AA]">{c.d}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-3xl border border-white/[0.08] bg-[#11111B] p-7">
        <h2 className="font-display text-xl font-bold">How we choose templates</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-[14.5px] leading-relaxed text-[#A1A1AA]">
          <li>We track real trends across Instagram Reels, YouTube Shorts & Moj.</li>
          <li>We test each CapCut / VN link to make sure it opens correctly.</li>
          <li>We never invent fake download counts or fake “viral” badges — trending is set by our editors only.</li>
          <li>We add fresh drops regularly, including festival specials for Diwali, Holi, Eid & Christmas.</li>
        </ul>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/explore" className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF4FA3] to-[#A78BFA] px-6 py-3.5 text-[15px] font-bold text-white">
          Start exploring <ArrowRight className="h-4 w-4" />
        </Link>
        <Link href="/contact" className="rounded-2xl border border-white/12 bg-white/[0.05] px-6 py-3.5 text-[15px] font-bold text-white">
          Contact us
        </Link>
      </div>
    </main>
  );
}
