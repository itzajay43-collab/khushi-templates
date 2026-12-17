import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions – Khushi Templates",
  description: "Free-use terms for Khushi Templates. Everything is free, with fair-use rules.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 pb-12 pt-10 sm:px-6">
      <p className="text-[11.5px] font-bold uppercase tracking-[0.24em] text-[#FF8AC2]">Legal</p>
      <h1 className="font-display mt-2 text-[clamp(1.9rem,4.5vw,2.6rem)] font-bold">Terms & Conditions</h1>
      <p className="mt-1 text-[13px] text-[#71717A]">Last updated: December 2026</p>
      <div className="mt-6 space-y-5 text-[14.5px] leading-relaxed text-[#D4D4D8]">
        <section className="rounded-2xl border border-white/[0.08] bg-[#11111B] p-5">
          <h2 className="font-display font-bold text-white">1. 100% free access</h2>
          <p className="mt-2 text-[#A1A1AA]">All templates listed on Khushi Templates are free to discover, preview and open. There are no paid tiers, subscriptions, lock-ins or download limits on our side. You never need an account on this website to use a template.</p>
        </section>
        <section className="rounded-2xl border border-white/[0.08] bg-[#11111B] p-5">
          <h2 className="font-display font-bold text-white">2. Official template links</h2>
          <p className="mt-2 text-[#A1A1AA]">“Use this template” opens an official CapCut or VN link supplied by our team. Use of CapCut / VN apps is governed by their own terms. We do not host CapCut or VN project files ourselves unless explicitly stated.</p>
        </section>
        <section className="rounded-2xl border border-white/[0.08] bg-[#11111B] p-5">
          <h2 className="font-display font-bold text-white">3. Fair use</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[#A1A1AA]">
            <li>Use templates for personal and commercial video creation where the CapCut / VN licence allows.</li>
            <li>Don&apos;t scrape, bulk-copy or re-host our curated listings as your own directory.</li>
            <li>Don&apos;t misrepresent Khushi Templates branding as your own.</li>
          </ul>
        </section>
        <section className="rounded-2xl border border-white/[0.08] bg-[#11111B] p-5">
          <h2 className="font-display font-bold text-white">4. Content accuracy</h2>
          <p className="mt-2 text-[#A1A1AA]">We test links regularly but CapCut / VN may change or remove templates. If a link breaks, tell us via Contact and we&apos;ll fix or remove it. We never show fake view counts or fake testimonials.</p>
        </section>
        <section className="rounded-2xl border border-white/[0.08] bg-[#11111B] p-5">
          <h2 className="font-display font-bold text-white">5. Changes</h2>
          <p className="mt-2 text-[#A1A1AA]">We may update these terms as the site grows. Continued use means you accept the latest version.</p>
        </section>
      </div>
    </main>
  );
}
