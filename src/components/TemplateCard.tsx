"use client";

import Link from "next/link";
import { Play, Eye, Flame, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatViews } from "@/lib/utils";
import type { Template } from "@/db/schema";

export default function TemplateCard({ t, priority = false }: { t: Template; priority?: boolean }) {
  const tags = Array.isArray(t.tags) ? (t.tags as string[]) : [];
  return (
    <article className="t-card group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#171722]">
      <Link href={`/template/${t.slug}`} className="block" aria-label={t.title}>
        <div className="relative aspect-[9/16] overflow-hidden bg-[#11111B]">
          {t.thumbnailUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={t.thumbnailUrl}
              alt={t.title}
              loading={priority ? "eager" : "lazy"}
              className="thumb h-full w-full object-cover"
            />
          ) : (
            <div className="grid h-full w-full place-items-center bg-gradient-to-br from-[#FF4FA3]/30 to-[#A78BFA]/30">
              <span className="font-display text-2xl font-bold text-white/60">KH</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/20" />

          {/* top badges */}
          <div className="absolute left-2.5 top-2.5 flex gap-1.5">
            <span
              className={cn(
                "rounded-full px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.08em]",
                t.platform === "capcut" ? "bg-black/70 text-white backdrop-blur" : "bg-[#A78BFA] text-[#0B0B13]"
              )}
            >
              {t.platform === "capcut" ? "CapCut" : "VN"}
            </span>
            {t.isTrending && (
              <span className="flex items-center gap-1 rounded-full bg-gradient-to-r from-[#FF4FA3] to-[#FF8A5C] px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.08em] text-white">
                <Flame className="h-3 w-3" /> Hot
              </span>
            )}
          </div>

          {t.viewsCount > 0 && (
            <span className="absolute right-2.5 top-2.5 flex items-center gap-1 rounded-full bg-black/60 px-2 py-1 text-[11px] font-medium text-white/90 backdrop-blur">
              <Eye className="h-3 w-3" /> {formatViews(t.viewsCount)}
            </span>
          )}

          {/* preview hover button */}
          <span className="absolute inset-0 grid place-items-center opacity-0 transition duration-300 group-hover:opacity-100">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-white/15 backdrop-blur-xl transition group-hover:scale-110">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-r from-[#FF4FA3] to-[#A78BFA] shadow-xl">
                <Play className="ml-0.5 h-5 w-5 fill-white text-white" />
              </span>
            </span>
          </span>

          {/* bottom info */}
          <div className="absolute inset-x-0 bottom-0 p-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF8AC2]">
              {t.category}
            </p>
            <h3 className="clamp-2 font-display mt-1 text-[15px] font-semibold leading-snug text-white">
              {t.title}
            </h3>
            <span className="mt-2.5 flex items-center justify-center gap-1.5 rounded-xl bg-white/[0.12] py-2 text-[12.5px] font-semibold text-white backdrop-blur transition group-hover:bg-gradient-to-r group-hover:from-[#FF4FA3] group-hover:to-[#A78BFA]">
              <Play className="h-3.5 w-3.5" /> Preview
            </span>
          </div>
        </div>
      </Link>
      {tags.length > 0 && (
        <span className="sr-only">{tags.join(", ")}</span>
      )}
      {t.isTrending && <span className="sr-only">Trending</span>}
      {t.status === "draft" && (
        <span className="absolute bottom-2 right-2 flex items-center gap-1 text-[10px] text-amber-300">
          <Sparkles className="h-3 w-3" /> Draft
        </span>
      )}
    </article>
  );
}

export function TemplateSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#171722]">
      <div className="skeleton aspect-[9/16] w-full" />
      <div className="space-y-2 p-3">
        <div className="skeleton h-3 w-2/3 rounded" />
        <div className="skeleton h-4 w-full rounded" />
      </div>
    </div>
  );
}
