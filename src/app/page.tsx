import Link from "next/link";
import { ArrowRight, BadgeCheck, Clapperboard, Flame, HeartHandshake, RefreshCw, Scissors, Send, AtSign, Play, ChevronRight, Sparkles } from "lucide-react";
import { db } from "@/db";
import { templates, categories } from "@/db/schema";
import { desc, eq, and } from "drizzle-orm";
import HeroCollage from "@/components/HeroCollage";
import TemplateCard from "@/components/TemplateCard";
import SectionHeading from "@/components/SectionHeading";
import { SITE, CATEGORY_META } from "@/lib/site";

export const dynamic = "force-dynamic";
export const revalidate = 60;

async function getData() {
  try {
    const [trending, recent, allCats, capcutCount, vnCount] = await Promise.all([
      db.select().from(templates).where(and(eq(templates.status, "published"), eq(templates.isTrending, true))).orderBy(desc(templates.createdAt)).limit(8),
      db.select().from(templates).where(eq(templates.status, "published")).orderBy(desc(templates.createdAt)).limit(8),
      db.select().from(categories).limit(12),
      db.select({ id: templates.id }).from(templates).where(and(eq(templates.status, "published"), eq(templates.platform, "capcut"))),
      db.select({ id: templates.id }).from(templates).where(and(eq(templates.status, "published"), eq(templates.platform, "vn"))),
    ]);
    // fallback: if no trending flagged, use most recent
    const trendList = trending.length > 0 ? trending : recent.slice(0, 8);
    return { trending: trendList, recent, cats: allCats, capcutCount: capcutCount.length, vnCount: vnCount.length };
  } catch {
    return { trending: [], recent: [], cats: [], capcutCount: 0, vnCount: 0 };
  }
}

const FALLBACK_CATS = [
  { name: "Trending", slug: "trending" },
  { name: "Romantic", slug: "romantic" },
  { name: "Attitude", slug: "attitude" },
  { name: "Cinematic", slug: "cinematic" },
  { name: "Birthday", slug: "birthday" },
  { name: "Travel", slug: "travel" },
  { name: "Aesthetic", slug: "aesthetic" },
  { name: "Slow Motion", slug: "slow-motion" },
  { name: "Couple", slug: "couple" },
  { name: "Beat Sync", slug: "beat-sync" },
  { name: "Sad & Emotional", slug: "sad-emotional" },
  { name: "Festival Special", slug: "festival-special" },
];

export default async function HomePage() {
  const { trending, recent, cats, capcutCount, vnCount } = await getData();
  const catList = cats.length > 0 ? cats.map((c) => ({ name: c.name, slug: c.slug, imageUrl: c.imageUrl })) : FALLBACK_CATS.map((c) => ({ ...c, imageUrl: "" }));

  return (
    <main>
      {/* HERO */}
      <section className="grid-noise relative overflow-hidden">
        <div className="orb -top-24 left-1/4 h-80 w-80 bg-[#FF4FA3]/20" />
        <div className="orb -top-10 right-1/4 h-72 w-72 bg-[#A78BFA]/20" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-14 pt-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:pt-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF4FA3]/30 bg-[#FF4FA3]/10 px-4 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#FF8AC2]">
              <Sparkles className="h-3.5 w-3.5" /> Your next edit starts here ✦
            </span>
            <h1 className="font-display mt-5 text-[clamp(2.4rem,6vw,4.3rem)] font-bold leading-[1.04] tracking-tight">
              Make Every Edit <br />
              <span className="text-gradient">Unforgettable.</span>
            </h1>
            <p className="mt-5 max-w-lg text-[15.5px] leading-relaxed text-[#A1A1AA] sm:text-[16.5px]">
              Discover beautiful, trending and aesthetic CapCut & VN templates. Find your style and create something
              unforgettable — 100% free, no login needed.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/explore"
                className="group flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF4FA3] to-[#A78BFA] px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_16px_40px_-12px_rgba(255,79,163,0.7)] transition hover:brightness-110"
              >
                Explore Templates <ArrowRight className="h-4.5 w-4.5 transition group-hover:translate-x-1" />
              </Link>
              <Link
                href="/capcut"
                className="flex items-center gap-2 rounded-2xl border border-white/12 bg-white/[0.05] px-6 py-3.5 text-[15px] font-semibold text-white transition hover:border-[#FF4FA3]/40 hover:bg-white/[0.08]"
              >
                <Scissors className="h-4.5 w-4.5 text-[#FF8AC2]" /> Browse CapCut
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-[13px] text-[#A1A1AA]">
              <span className="flex items-center gap-1.5">
                <BadgeCheck className="h-4 w-4 text-emerald-400" /> 100% Free forever
              </span>
              <span className="flex items-center gap-1.5">
                <Flame className="h-4 w-4 text-[#FF8AC2]" /> Fresh drops weekly
              </span>
              <span className="flex items-center gap-1.5">
                <HeartHandshake className="h-4 w-4 text-[#A78BFA]" /> No login required
              </span>
            </div>
          </div>
          <HeroCollage />
        </div>

        {/* marquee */}
        <div className="relative border-y border-white/[0.07] bg-white/[0.02] py-3">
          <div className="flex overflow-hidden">
            <div className="animate-marquee flex shrink-0 items-center gap-8 pr-8 text-[13px] font-semibold uppercase tracking-[0.2em] text-white/50">
              {[0, 1].map((k) => (
                <span key={k} className="flex items-center gap-8">
                  {["Trending", "Romantic", "Beat Sync", "Cinematic", "Aesthetic", "Couple", "Travel", "Attitude", "Slow Motion", "Festival Special"].map((c) => (
                    <span key={c + k} className="flex items-center gap-8">
                      <span>{c}</span>
                      <span className="text-[#FF4FA3]">✦</span>
                    </span>
                  ))}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TRENDING */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
        <SectionHeading
          eyebrow="Handpicked heat"
          title={<>Trending <span className="text-gradient">Templates</span></>}
          desc="The edits creators are loving right now — updated by our team, never auto-faked."
          href="/explore?sort=trending"
          linkLabel="All trending"
        />
        {trending.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-white/12 bg-white/[0.02] p-10 text-center">
            <Flame className="mx-auto h-8 w-8 text-[#FF4FA3]" />
            <p className="font-display mt-3 text-lg font-bold">Fresh templates are on the way</p>
            <p className="mx-auto mt-1 max-w-sm text-sm text-[#A1A1AA]">
              Our curators are adding new CapCut & VN templates. Check back soon or browse all templates.
            </p>
            <Link href="/explore" className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-5 py-2.5 text-sm font-semibold hover:bg-white/[0.12]">
              Browse all <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {trending.map((t) => (
              <TemplateCard key={t.id} t={t} />
            ))}
          </div>
        )}
      </section>

      {/* PLATFORM SHOWCASE */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
        <div className="grid gap-5 lg:grid-cols-2">
          <Link
            href="/capcut"
            className="group relative overflow-hidden rounded-[1.8rem] border border-white/10 bg-gradient-to-br from-[#FF4FA3]/25 via-[#171722] to-[#11111B] p-7 transition hover:border-[#FF4FA3]/40 sm:p-9"
          >
            <div className="orb -right-16 -top-16 h-56 w-56 bg-[#FF4FA3]/30" />
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#FF8AC2]">Platform 01</p>
            <h3 className="font-display mt-2 text-[clamp(1.6rem,3vw,2.3rem)] font-bold leading-tight">
              CAPCUT <br /> TEMPLATES
            </h3>
            <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-[#A1A1AA]">
              Discover trending CapCut edits — one-tap velocity, beat sync & aesthetic transitions.
              {capcutCount > 0 && <span className="text-white/80"> {capcutCount} free templates live.</span>}
            </p>
            <span className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-[14px] font-bold text-black transition group-hover:gap-3">
              <Scissors className="h-4 w-4" /> Open CapCut edits <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
          <Link
            href="/vn"
            className="group relative overflow-hidden rounded-[1.8rem] border border-white/10 bg-gradient-to-br from-[#A78BFA]/25 via-[#171722] to-[#11111B] p-7 transition hover:border-[#A78BFA]/40 sm:p-9"
          >
            <div className="orb -right-16 -top-16 h-56 w-56 bg-[#A78BFA]/30" />
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#C4B5FD]">Platform 02</p>
            <h3 className="font-display mt-2 text-[clamp(1.6rem,3vw,2.3rem)] font-bold leading-tight">
              VN <br /> TEMPLATES
            </h3>
            <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-[#A1A1AA]">
              Explore cinematic VN templates — film colour grades, smooth curves & pro timelines.
              {vnCount > 0 && <span className="text-white/80"> {vnCount} free templates live.</span>}
            </p>
            <span className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-[14px] font-bold text-black transition group-hover:gap-3">
              <Clapperboard className="h-4 w-4" /> Open VN edits <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
        <SectionHeading
          eyebrow="Find your vibe"
          title={<>Browse by <span className="text-gradient">Category</span></>}
          desc="Twelve curated moods — from romantic slow-mo to festival bangers."
          href="/categories"
          linkLabel="All categories"
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {catList.slice(0, 8).map((c) => {
            const meta = CATEGORY_META[c.slug] || { blurb: "Curated edits", gradient: "from-[#FF4FA3] to-[#A78BFA]" };
            return (
              <Link
                key={c.slug}
                href={`/categories/${c.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#171722] p-5 transition hover:-translate-y-1 hover:border-[#FF4FA3]/30 hover:shadow-[0_18px_50px_-16px_rgba(255,79,163,0.5)]"
              >
                <span className={`inline-grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br text-white ${meta.gradient}`}>
                  <Sparkles className="h-5 w-5" />
                </span>
                <p className="font-display mt-3 text-[16px] font-bold capitalize">{c.name}</p>
                <p className="mt-0.5 text-[12.5px] text-[#A1A1AA]">{meta.blurb}</p>
                <span className="mt-3 flex items-center gap-1 text-[12.5px] font-semibold text-[#FF8AC2]">
                  Explore <ChevronRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* RECENTLY ADDED */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
        <SectionHeading
          eyebrow="Just dropped"
          title={<>Recently <span className="text-gradient">Added</span></>}
          desc="The latest published templates — fresh from the studio."
          href="/explore?sort=newest"
          linkLabel="View all"
        />
        {recent.length === 0 ? (
          <div className="rounded-3xl border border-white/[0.08] bg-[#11111B] p-10 text-center text-sm text-[#A1A1AA]">
            New templates are being curated. Please check back soon.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {recent.map((t) => (
              <TemplateCard key={t.id} t={t} />
            ))}
          </div>
        )}
      </section>

      {/* WHY */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
        <div className="relative overflow-hidden rounded-[1.8rem] border border-white/[0.08] bg-[#11111B] p-7 sm:p-12">
          <div className="orb -left-20 -top-20 h-64 w-64 bg-[#FF4FA3]/15" />
          <div className="orb -bottom-20 -right-20 h-64 w-64 bg-[#A78BFA]/15" />
          <div className="relative">
            <p className="text-center text-[11.5px] font-bold uppercase tracking-[0.24em] text-[#FF8AC2]">
              Why Khushi Templates?
            </p>
            <h2 className="font-display mx-auto mt-2 max-w-xl text-center text-[clamp(1.6rem,3.5vw,2.5rem)] font-bold">
              Built for creators who <span className="text-gradient">love editing</span>
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: BadgeCheck, t: "Carefully Selected", d: "Every template is reviewed for quality, trend & smooth transitions." },
                { icon: Scissors, t: "Easy to Use", d: "One tap to open in CapCut or VN. No tutorials, no confusion." },
                { icon: RefreshCw, t: "Fresh Regularly", d: "New aesthetic, cinematic & festival edits added every week." },
                { icon: HeartHandshake, t: "Free for Everyone", d: "No paywall. No login. No limits. Just create." },
              ].map((f) => (
                <div key={f.t} className="rounded-2xl border border-white/[0.08] bg-[#171722] p-5">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-[#FF4FA3] to-[#A78BFA] text-white">
                    <f.icon className="h-5 w-5" />
                  </span>
                  <p className="font-display mt-3 text-[15.5px] font-bold">{f.t}</p>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-[#A1A1AA]">{f.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* COMMUNITY CTA */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
        <div className="relative overflow-hidden rounded-[1.8rem] bg-gradient-to-br from-[#FF4FA3] via-[#C86DD7] to-[#A78BFA] p-8 text-center sm:p-14">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_50%)]" />
          <div className="relative">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.28em] text-white/85">Join  the  movement</p>
            <h2 className="font-display mt-2 text-[clamp(2rem,5vw,3.2rem)] font-bold tracking-tight text-white">
              Create. Edit. Inspire.
            </h2>
            <p className="mx-auto mt-3 max-w-md text-[14.5px] leading-relaxed text-white/85">
              Follow Khushi Templates for daily drops, trending audios & editing ideas. Tag us to get featured.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-2xl bg-black/30 px-5 py-3 text-[14px] font-bold text-white backdrop-blur transition hover:bg-black/45">
                <AtSign className="h-4 w-4" /> Instagram
              </a>
              <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-2xl bg-black/30 px-5 py-3 text-[14px] font-bold text-white backdrop-blur transition hover:bg-black/45">
                <Play className="h-4 w-4" /> YouTube
              </a>
              <a href={SITE.social.telegram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-[14px] font-bold text-black transition hover:brightness-95">
                <Send className="h-4 w-4" /> Telegram
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
