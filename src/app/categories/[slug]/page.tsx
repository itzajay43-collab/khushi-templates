import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { categories } from "@/db/schema";
import { eq } from "drizzle-orm";
import ExploreClient from "@/components/ExploreClient";
import { CATEGORY_META } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const pretty = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  return {
    title: `${pretty} Templates – Khushi Templates`,
    description: `Free ${pretty} CapCut & VN templates. ${CATEGORY_META[slug]?.blurb || "Curated aesthetic edits"}. No login, 100% free.`,
    alternates: { canonical: `/categories/${slug}` },
  };
}

export default async function CategoryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let catName = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  try {
    const rows = await db.select().from(categories).where(eq(categories.slug, slug)).limit(1);
    if (rows[0]) catName = rows[0].name;
    else if (!CATEGORY_META[slug] && !/^[a-z0-9-]+$/.test(slug)) notFound();
  } catch {}

  return (
    <main className="mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6">
      <Suspense fallback={<div className="py-20 text-center text-sm text-[#A1A1AA]">Loading {catName}…</div>}>
        <ExploreClient
          initialCats={[{ name: catName, slug }]}
          initialCategory={slug}
          title={<>{catName} <span className="text-gradient">Templates</span></>}
          subtitle={`${CATEGORY_META[slug]?.blurb || "Curated free edits"} — filter, preview and use in CapCut or VN.`}
        />
      </Suspense>
    </main>
  );
}
