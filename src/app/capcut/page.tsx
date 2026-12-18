
import { Suspense } from "react";
import type { Metadata } from "next";
import { db } from "@/db";
import { categories } from "@/db/schema";
import { asc } from "drizzle-orm";
import ExploreClient from "@/components/ExploreClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Free CapCut Templates Download – Trending Reels & Edits",
  description:
    "Explore free CapCut templates for Instagram Reels, trending transitions, beat sync edits, romantic videos, attitude edits and aesthetic videos. Discover creative edits with Khushi Templates.",
  alternates: {
    canonical: "/capcut",
  },
  openGraph: {
    type: "website",
    title: "Free CapCut Templates – Khushi Templates",
    description:
      "Discover trending free CapCut templates, beat sync transitions, aesthetic edits and creative video templates.",
    url: "/capcut",
    siteName: "Khushi Templates",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Free CapCut Templates – Khushi Templates",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free CapCut Templates – Khushi Templates",
    description:
      "Explore free trending CapCut templates, aesthetic edits and beat sync transitions.",
    images: ["/og.jpg"],
  },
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
    { name: "Beat Sync", slug: "beat-sync" },
    { name: "Aesthetic", slug: "aesthetic" },
    { name: "Birthday", slug: "birthday" },
  ];
}

export default async function CapCutPage() {
  const cats = await getCats();

  return (
    <main className="mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6">
      <Suspense
        fallback={
          <div className="py-20 text-center text-sm text-[#A1A1AA]">
            Loading CapCut edits…
          </div>
        }
      >
        <ExploreClient
          initialCats={cats}
          platform="capcut"
          title={
            <>
              CapCut <span className="text-gradient">Templates</span>
            </>
          }
          subtitle="One-tap trending CapCut edits — velocity, beat sync, aesthetic transitions. Tap any card to preview & use free."
        />
      </Suspense>
    </main>
  );
}
