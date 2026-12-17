import { Suspense } from "react";
import type { Metadata } from "next";
import { db } from "@/db";
import { categories } from "@/db/schema";
import { asc } from "drizzle-orm";
import ExploreClient from "@/components/ExploreClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Explore Free Templates – Khushi Templates",
  description: "Search free CapCut & VN templates by vibe, platform and trend. 100% free, no login needed.",
  alternates: { canonical: "/explore" },
};

async function getCats() {
  try {
    const rows = await db.select().from(categories).orderBy(asc(categories.name));
    if (rows.length) return rows.map((c) => ({ name: c.name, slug: c.slug }));
  } catch {}
  return [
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
}

export default async function ExplorePage() {
  const cats = await getCats();
  return (
    <main className="mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6">
      <Suspense fallback={<div className="py-20 text-center text-sm text-[#A1A1AA]">Loading discovery…</div>}>
        <ExploreClient
          initialCats={cats}
          title={<>Explore <span className="text-gradient">Templates</span></>}
          subtitle="Search 100% free CapCut & VN templates. Filter by platform, vibe and trend — no login, no paywall."
        />
      </Suspense>
    </main>
  );
}
