
import { NextResponse } from "next/server";
import { db } from "@/db";
import { templates } from "@/db/schema";
import { and, or, eq, ilike, desc, asc, sql } from "drizzle-orm";
import { requireAdmin } from "@/lib/auth";
import { slugify } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);

    const q = (url.searchParams.get("q") || "").trim();
    const platform = url.searchParams.get("platform") || "all";
    const category = url.searchParams.get("category") || "all";
    const sort = url.searchParams.get("sort") || "newest";
    const status = url.searchParams.get("status") || "published";

    const page = Math.max(
      1,
      parseInt(url.searchParams.get("page") || "1", 10)
    );

    const limit = Math.min(
      48,
      Math.max(
        1,
        parseInt(url.searchParams.get("limit") || "12", 10)
      )
    );

    const offset = (page - 1) * limit;

    const conds = [];

    if (status !== "all") {
      conds.push(
        eq(templates.status, status as "published" | "draft")
      );
    }

    if (platform === "capcut" || platform === "vn") {
      conds.push(eq(templates.platform, platform));
    }

    if (category !== "all") {
      conds.push(eq(templates.categorySlug, category));
    }

    if (q) {
      conds.push(
        or(
          ilike(templates.title, `%${q}%`),
          ilike(templates.description, `%${q}%`),
          ilike(templates.category, `%${q}%`)
        )!
      );
    }

    if (sort === "trending") {
      conds.push(eq(templates.isTrending, true));
    }

    const where = conds.length ? and(...conds) : undefined;

    let orderBy;

    if (sort === "popular") {
      orderBy = desc(templates.viewsCount);
    } else if (sort === "oldest") {
      orderBy = asc(templates.createdAt);
    } else {
      orderBy = desc(templates.createdAt);
    }

    const rows = await db
      .select()
      .from(templates)
      .where(where)
      .orderBy(orderBy)
      .limit(limit)
      .offset(offset);

    const countRes = await db
      .select({
        c: sql<number>`count(*)::int`,
      })
      .from(templates)
      .where(where);

    const total = countRes[0]?.c ?? 0;

    return NextResponse.json({
      items: rows,
      total,
      page,
      pages: Math.max(1, Math.ceil(total / limit)),
    });
  } catch (e: unknown) {
    console.error("GET /api/templates error:", e);

    return NextResponse.json(
      {
        error: "Failed to load templates",
        details: e instanceof Error ? e.message : String(e),
      },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    await requireAdmin();

    const b = await req.json();

    const title = String(b.title || "").trim();

    if (!title) {
      return NextResponse.json(
        { error: "Title is required" },
        { status: 400 }
      );
    }

    const slug = (
      String(b.slug || "").trim() || slugify(title)
    ).toLowerCase();

    if (!/^[a-z0-9-]+$/.test(slug)) {
      return NextResponse.json(
        {
          error:
            "Slug must be lowercase letters, numbers and hyphens",
        },
        { status: 400 }
      );
    }

    const platform = b.platform === "vn" ? "vn" : "capcut";
    const category = String(b.category || "Trending").trim();

    const categorySlug =
      String(b.categorySlug || slugify(category)).trim() ||
      "trending";

    const rows = await db
      .insert(templates)
      .values({
        title,
        slug,
        platform,
        category,
        categorySlug,
        description: String(b.description || ""),
        thumbnailUrl: String(b.thumbnailUrl || ""),
        previewVideoUrl: String(b.previewVideoUrl || ""),
        officialTemplateUrl: String(b.officialTemplateUrl || ""),
        tags: Array.isArray(b.tags)
          ? b.tags.map(String).slice(0, 12)
          : typeof b.tags === "string"
            ? b.tags
                .split(",")
                .map((s: string) => s.trim())
                .filter(Boolean)
                .slice(0, 12)
            : [],
        isFeatured: Boolean(b.isFeatured),
        isTrending: Boolean(b.isTrending),
        status: b.status === "draft" ? "draft" : "published",
        viewsCount: 0,
      })
      .returning();

    return NextResponse.json(
      { item: rows[0] },
      { status: 201 }
    );
  } catch (e: unknown) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    console.error("POST /api/templates error:", e);

    const message =
      e instanceof Error ? e.message : String(e);

    const msg = message.toLowerCase().includes("unique")
      ? "Slug already exists"
      : "Failed to create template";

    return NextResponse.json(
      {
        error: msg,
        details: message,
      },
      { status: 500 }
    );
  }
}
