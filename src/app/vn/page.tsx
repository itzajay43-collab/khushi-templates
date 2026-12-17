import { Suspense } from "react";
import type { Metadata } from "next";
import { db } from "@/db";
import { categories } from "@/db/schema";
import { asc } from "drizzle-orm";
import ExploreClient from "@/components/ExploreClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Free VN Templates – Khushi Templates",
  description: "Explore cinematic VN video editor templates — film grades, smooth curves and pro timelines. Free forever.",
  alternates: { canonical: "/vn" },
};

async function getCats() {
  try {
    const rows = await db.select().from(categories).orderBy(asc(categories.name));
    if (rows.length) return rows.map((c) => ({ name: c.name, slug: c.slug }));
  } catch {}
  return [
    { name: "Cinematic", slug: "cinematic" },
    { name: "Travel", slug: "travel" },
    { name: "Slow Motion", slug: "slow-motion" },
    { name: "Couple", slug: "couple" },
    { name: "Aesthetic", slug: "aesthetic" },
  ];
}

export default async function VNPage() {
  const cats = await getCats();
  return (
    <main className="mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6">
      <Suspense fallback={<div className="py-20 text-center text-sm text-[#A1A1AA]">Loading VN edits…</div>}>
        <ExploreClient
          initialCats={cats}
          platform="vn"
          title={<>VN <span className="text-gradient">Templates</span></>}
          subtitle="Cinematic VN timelines — film colour, silky slow-mo and travel vlogs. Preview free, use in VN in one tap."
        />
      </Suspense>
    </main>
  );
}
