import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy – Khushi Templates",
  description: "How Khushi Templates handles your data. Minimal collection, no selling, no tracking beyond basics.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 pb-12 pt-10 sm:px-6">
      <p className="text-[11.5px] font-bold uppercase tracking-[0.24em] text-[#FF8AC2]">Legal</p>
      <h1 className="font-display mt-2 text-[clamp(1.9rem,4.5vw,2.6rem)] font-bold">Privacy Policy</h1>
      <p className="mt-1 text-[13px] text-[#71717A]">Last updated: December 2026</p>
      <div className="prose-khushi mt-6 space-y-5 text-[14.5px] leading-relaxed text-[#D4D4D8]">
        <p>Khushi Templates is a 100% free template discovery platform. We believe in minimal data collection. This policy explains what we collect and why.</p>
        <section className="rounded-2xl border border-white/[0.08] bg-[#11111B] p-5">
          <h2 className="font-display font-bold text-white">1. What we collect</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[#A1A1AA]">
            <li><strong className="text-white">Browsing:</strong> anonymous template views to know what&apos;s popular. No accounts needed.</li>
            <li><strong className="text-white">Newsletter (optional):</strong> your email only if you subscribe. Unsubscribe anytime.</li>
            <li><strong className="text-white">Contact form:</strong> name, email and message so we can reply.</li>
            <li><strong className="text-white">Admin:</strong> login email for site management only.</li>
          </ul>
        </section>
        <section className="rounded-2xl border border-white/[0.08] bg-[#11111B] p-5">
          <h2 className="font-display font-bold text-white">2. What we never do</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[#A1A1AA]">
            <li>We never sell your data.</li>
            <li>We never require registration to view or use templates.</li>
            <li>We never run payments, so we never see card details.</li>
            <li>We never expose admin credentials or secret keys.</li>
          </ul>
        </section>
        <section className="rounded-2xl border border-white/[0.08] bg-[#11111B] p-5">
          <h2 className="font-display font-bold text-white">3. Cookies & analytics</h2>
          <p className="mt-2 text-[#A1A1AA]">We use a single essential cookie to keep admins logged in. We may use privacy-friendly analytics (page views only). No advertising trackers.</p>
        </section>
        <section className="rounded-2xl border border-white/[0.08] bg-[#11111B] p-5">
          <h2 className="font-display font-bold text-white">4. Third-party links</h2>
          <p className="mt-2 text-[#A1A1AA]">“Use this template” buttons open official CapCut / VN links in a new tab. Those platforms have their own privacy policies — please review them.</p>
        </section>
        <section className="rounded-2xl border border-white/[0.08] bg-[#11111B] p-5">
          <h2 className="font-display font-bold text-white">5. Your rights & contact</h2>
          <p className="mt-2 text-[#A1A1AA]">You can ask us to delete your newsletter email or contact message anytime via the Contact page. We respond within 7 days.</p>
        </section>
      </div>
    </main>
  );
}
