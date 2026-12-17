"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, SlidersHorizontal, X, Loader2, SearchX, ChevronDown } from "lucide-react";
import TemplateCard, { TemplateSkeleton } from "./TemplateCard";
import { cn } from "@/lib/utils";
import type { Template } from "@/db/schema";

type Cat = { name: string; slug: string };

export default function ExploreClient({
  initialCats,
  platform: fixedPlatform = "all",
  title,
  subtitle,
  initialCategory = "all",
}: {
  initialCats: Cat[];
  platform?: "all" | "capcut" | "vn";
  title: React.ReactNode;
  subtitle: string;
  initialCategory?: string;
}) {
  const sp = useSearchParams();
  const router = useRouter();
  const [q, setQ] = useState(sp.get("q") || "");
  const [platform, setPlatform] = useState<string>(sp.get("platform") || fixedPlatform);
  const [cat, setCat] = useState(sp.get("category") || initialCategory);
  const [sort, setSort] = useState(sp.get("sort") || "newest");
  const [items, setItems] = useState<Template[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");
  const [debouncedQ, setDebouncedQ] = useState(q);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQ(q), 350);
    return () => clearTimeout(t);
  }, [q]);

  const fetchPage = useCallback(
    async (p: number, append: boolean) => {
      if (append) setLoadingMore(true);
      else setLoading(true);
      setError("");
      try {
        const params = new URLSearchParams({
          q: debouncedQ,
          platform: fixedPlatform !== "all" ? fixedPlatform : platform,
          category: cat,
          sort,
          page: String(p),
          limit: "12",
        });
        const r = await fetch(`/api/templates?${params.toString()}`);
        if (!r.ok) throw new Error("Failed to load");
        const j = await r.json();
        setItems((prev) => (append ? [...prev, ...j.items] : j.items));
        setTotal(j.total);
        setPages(j.pages);
        setPage(p);
      } catch {
        setError("Couldn't load templates. Check your connection and try again.");
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [debouncedQ, platform, cat, sort, fixedPlatform]
  );

  useEffect(() => {
    fetchPage(1, false);
    // sync URL (shallow)
    const params = new URLSearchParams();
    if (debouncedQ) params.set("q", debouncedQ);
    if ((fixedPlatform === "all" ? platform : fixedPlatform) !== "all") params.set("platform", fixedPlatform !== "all" ? fixedPlatform : platform);
    if (cat !== "all") params.set("category", cat);
    if (sort !== "newest") params.set("sort", sort);
    const qs = params.toString();
    router.replace(`${window.location.pathname}${qs ? `?${qs}` : ""}`, { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQ, platform, cat, sort]);

  const hasFilters = useMemo(() => debouncedQ !== "" || cat !== "all" || (fixedPlatform === "all" && platform !== "all") || sort !== "newest", [debouncedQ, cat, platform, sort, fixedPlatform]);

  function clearAll() {
    setQ("");
    setPlatform("all");
    setCat("all");
    setSort("newest");
  }

  return (
    <div>
      {/* header */}
      <div className="relative overflow-hidden rounded-[1.6rem] border border-white/[0.08] bg-[#11111B] p-6 sm:p-9">
        <div className="orb -right-20 -top-20 h-56 w-56 bg-[#FF4FA3]/20" />
        <div className="orb -bottom-24 -left-16 h-56 w-56 bg-[#A78BFA]/20" />
        <div className="relative">
          <h1 className="font-display text-[clamp(1.7rem,4vw,2.6rem)] font-bold">{title}</h1>
          <p className="mt-1.5 max-w-lg text-[14px] text-[#A1A1AA]">{subtitle}</p>
          <div className="mt-5 flex items-center gap-2 rounded-2xl border border-white/10 bg-[#09090F]/70 p-1.5 pl-4 focus-within:border-[#FF4FA3]/50">
            <Search className="h-4.5 w-4.5 shrink-0 text-[#A1A1AA]" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search romantic, beat sync, birthday…"
              className="w-full bg-transparent py-2 text-[15px] text-white placeholder:text-[#71717A] focus:outline-none"
              aria-label="Search templates"
            />
            {q && (
              <button onClick={() => setQ("")} className="grid h-8 w-8 place-items-center rounded-full bg-white/[0.06] text-white/70 hover:text-white" aria-label="Clear search">
                <X className="h-4 w-4" />
              </button>
            )}
            <span className="hidden shrink-0 rounded-xl bg-white/[0.06] px-3 py-2 text-[12.5px] font-semibold text-white/70 sm:block">
              {loading ? "…" : `${total} found`}
            </span>
          </div>
        </div>
      </div>

      {/* filter bar */}
      <div className="sticky top-[68px] z-30 -mx-4 mt-5 bg-[#09090F]/85 px-4 py-3 backdrop-blur-xl sm:mx-0 sm:rounded-2xl sm:border sm:border-white/[0.07] sm:bg-[#11111B]/85">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#A1A1AA]" />
          {fixedPlatform === "all" && (
            <div className="flex shrink-0 gap-1.5 rounded-full bg-white/[0.05] p-1">
              {[
                ["all", "All"],
                ["capcut", "CapCut"],
                ["vn", "VN"],
              ].map(([v, l]) => (
                <button
                  key={v}
                  onClick={() => setPlatform(v)}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition",
                    platform === v ? "bg-gradient-to-r from-[#FF4FA3] to-[#A78BFA] text-white" : "text-[#A1A1AA] hover:text-white"
                  )}
                >
                  {l}
                </button>
              ))}
            </div>
          )}
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              onClick={() => setCat("all")}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition",
                cat === "all" ? "border-[#FF4FA3]/50 bg-[#FF4FA3]/12 text-white" : "border-white/10 bg-white/[0.04] text-[#A1A1AA] hover:text-white"
              )}
            >
              All vibes
            </button>
            {initialCats.map((c) => (
              <button
                key={c.slug}
                onClick={() => setCat(c.slug)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-[13px] font-medium capitalize transition",
                  cat === c.slug ? "border-[#FF4FA3]/50 bg-[#FF4FA3]/12 text-white" : "border-white/10 bg-white/[0.04] text-[#A1A1AA] hover:text-white"
                )}
              >
                {c.name}
              </button>
            ))}
          </div>
          <div className="relative ml-auto shrink-0">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="appearance-none rounded-full border border-white/10 bg-white/[0.05] py-1.5 pl-3.5 pr-8 text-[13px] font-semibold text-white focus:outline-none"
              aria-label="Sort templates"
            >
              <option value="newest" className="bg-[#171722]">Newest</option>
              <option value="popular" className="bg-[#171722]">Most viewed</option>
              <option value="trending" className="bg-[#171722]">Trending</option>
              <option value="oldest" className="bg-[#171722]">Oldest</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#A1A1AA]" />
          </div>
        </div>
      </div>

      {/* grid */}
      <div className="mt-6">
        {loading ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <TemplateSkeleton key={i} />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-3xl border border-rose-400/20 bg-rose-400/[0.06] p-10 text-center">
            <p className="font-display text-lg font-bold text-rose-200">Something went wrong</p>
            <p className="mx-auto mt-1 max-w-sm text-sm text-rose-200/70">{error}</p>
            <button onClick={() => fetchPage(1, false)} className="mt-4 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-black">
              Try again
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-white/12 bg-white/[0.02] p-12 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white/[0.05]">
              <SearchX className="h-6 w-6 text-[#A1A1AA]" />
            </span>
            <p className="font-display mt-4 text-xl font-bold">No templates found</p>
            <p className="mx-auto mt-1 max-w-sm text-sm text-[#A1A1AA]">
              Try a different keyword or clear your filters — new templates drop every week.
            </p>
            {hasFilters && (
              <button onClick={clearAll} className="mt-5 rounded-full bg-gradient-to-r from-[#FF4FA3] to-[#A78BFA] px-5 py-2.5 text-sm font-bold text-white">
                Clear all filters
              </button>
            )}
          </div>
        ) : (
          <>
            <p className="mb-4 text-[13px] text-[#A1A1AA]">
              Showing <span className="font-bold text-white">{items.length}</span> of{" "}
              <span className="font-bold text-white">{total}</span> free templates
            </p>
            <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
              {items.map((t) => (
                <TemplateCard key={t.id} t={t} />
              ))}
            </div>
            {page < pages && (
              <div className="mt-8 text-center">
                <button
                  onClick={() => fetchPage(page + 1, true)}
                  disabled={loadingMore}
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/12 bg-white/[0.05] px-7 py-3 text-[14px] font-bold text-white transition hover:border-[#FF4FA3]/40 hover:bg-[#FF4FA3]/10 disabled:opacity-60"
                >
                  {loadingMore && <Loader2 className="h-4 w-4 animate-spin" />}
                  {loadingMore ? "Loading…" : `Load more (${total - items.length} left)`}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
