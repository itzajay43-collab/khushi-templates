import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { SITE } from "@/lib/site";
import { AtSign, Play, Send, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us – Khushi Templates",
  description: "Say hello, request a template vibe or report a broken link. We reply within 2–3 days.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 pb-10 pt-10 sm:px-6">
      <p className="text-[11.5px] font-bold uppercase tracking-[0.24em] text-[#FF8AC2]">Say hello</p>
      <h1 className="font-display mt-2 text-[clamp(2rem,5vw,3rem)] font-bold">
        Contact <span className="text-gradient">Khushi</span>
      </h1>
      <p className="mt-2 max-w-lg text-[14.5px] text-[#A1A1AA]">
        Request a template style, report a broken link, or just say hi. We read every message.
      </p>
      <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-3">
          <div className="rounded-2xl border border-white/[0.08] bg-[#11111B] p-5">
            <p className="flex items-center gap-2 font-bold"><Mail className="h-4 w-4 text-[#FF8AC2]" /> Email</p>
            <p className="mt-1 text-sm text-[#A1A1AA]">hello@khushi-templates.vercel.app<br />Replies in 2–3 days</p>
          </div>
          <div className="rounded-2xl border border-white/[0.08] bg-[#11111B] p-5">
            <p className="font-bold">Follow for daily drops</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-full bg-white/[0.06] px-4 py-2 text-[13px] font-semibold hover:bg-white/[0.1]"><AtSign className="h-3.5 w-3.5" /> Instagram</a>
              <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-full bg-white/[0.06] px-4 py-2 text-[13px] font-semibold hover:bg-white/[0.1]"><Play className="h-3.5 w-3.5" /> YouTube</a>
              <a href={SITE.social.telegram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-full bg-white/[0.06] px-4 py-2 text-[13px] font-semibold hover:bg-white/[0.1]"><Send className="h-3.5 w-3.5" /> Telegram</a>
            </div>
          </div>
          <div className="rounded-2xl border border-[#FF4FA3]/20 bg-[#FF4FA3]/[0.06] p-5 text-[13.5px] leading-relaxed text-[#D4D4D8]">
            <strong className="text-white">Creators:</strong> want your edit featured? Send the CapCut / VN link + 9:16 thumbnail and we&apos;ll review it.
          </div>
        </div>
        <ContactForm />
      </div>
    </main>
  );
}
