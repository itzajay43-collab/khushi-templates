import Link from "next/link";
import type { Metadata } from "next";
import { Sparkles, ArrowRight } from "lucide-react";
import { db } from "@/db";
import { categories, templates } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import { CATEGORY_META, SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Template Categories – Khushi Templates",
  description: "Browse CapCut & VN templates by mood — trending, romantic, cinematic, birthday, travel and more.",
  alternates: { canonical: "/categories" },
};

export default async function CategoriesPage() {
  let cats: { name: string; slug: string; description: string; imageUrl: string; count: number }[] = [];
  try {
    const rows = await db.select().from(categories);
    const counts = await db
      .select({ slug: templates.categorySlug, c: sql<number>`count(*)::int` })
      .from(templates)
      .where(eq(templates.status, "published"))
      .groupBy(templates.categorySlug);
    const map = new Map(counts.map((r) => [r.slug, r.c]));
    cats = rows.map((c) => ({ name: c.name, slug: c.slug, description: c.description, imageUrl: c.imageUrl, count: map.get(c.slug) ?? 0 }));
  } catch {
    cats = [];
  }

  const fallback = [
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
  ].map((c) => ({ ...c, description: CATEGORY_META[c.slug]?.blurb || "", imageUrl: "", count: 0 }));

  const list = cats.length ? cats : fallback;

  return (
    <main className="mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6">
      <div className="max-w-xl">
        <p className="text-[11.5px] font-bold uppercase tracking-[0.24em] text-[#FF8AC2]">Find your vibe</p>
        <h1 className="font-display mt-2 text-[clamp(1.9rem,4.5vw,2.8rem)] font-bold">
          Browse by <span className="text-gradient">Category</span>
        </h1>
        <p className="mt-2 text-[14.5px] text-[#A1A1AA]">
          Twelve curated moods. Pick one and fall into endless free CapCut & VN edits.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c) => {
          const meta = CATEGORY_META[c.slug] || { blurb: c.description || "Curated edits", gradient: "from-[#FF4FA3] to-[#A78BFA]" };
          return (
            <Link
              key={c.slug}
              href={`/categories/${c.slug}`}
              className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#11111B] transition hover:-translate-y-1 hover:border-[#FF4FA3]/30 hover:shadow-[0_20px_60px_-18px_rgba(255,79,163,0.5)]"
            >
              {c.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={c.imageUrl} alt={c.name} className="h-40 w-full object-cover opacity-70 transition group-hover:scale-105 group-hover:opacity-90" loading="lazy" />
              ) : (
                <div className={`relative h-40 w-full bg-gradient-to-br ${meta.gradient} opacity-80`}>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_55%)]" />
                  <Sparkles className="absolute bottom-4 right-4 h-8 w-8 text-white/70" />
                  <span className="font-display absolute left-5 top-4 text-[13px] font-bold uppercase tracking-[0.2em] text-white/85">
                    Khushi ✦ {c.name}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between gap-3 p-5">
                <div>
                  <p className="font-display text-[18px] font-bold capitalize">{c.name}</p>
                  <p className="mt-0.5 text-[13px] text-[#A1A1AA]">{meta.blurb}</p>
                  {c.count > 0 && <p className="mt-1 text-[12px] font-semibold text-[#FF8AC2]">{c.count} templates</p>}
                </div>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/[0.06] transition group-hover:bg-gradient-to-r group-hover:from-[#FF4FA3] group-hover:to-[#A78BFA]">
                  <ArrowRight className="h-5 w-5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Template Categories – Khushi Templates",
            url: `${SITE.url}/categories`,
          }),
        }}
      />
    </main>
  );
}
