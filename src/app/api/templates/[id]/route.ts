
import { NextResponse } from "next/server";
import { db } from "@/db";
import { templates } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();

    const { id } = await params;
    const b = await req.json();

    const patch: Record<string, unknown> = {};

    if (b.title !== undefined) patch.title = String(b.title);
    if (b.slug !== undefined) patch.slug = String(b.slug).toLowerCase().trim();
    if (b.platform !== undefined) patch.platform = b.platform === "vn" ? "vn" : "capcut";
    if (b.category !== undefined) patch.category = String(b.category);
    if (b.categorySlug !== undefined) patch.categorySlug = String(b.categorySlug);
    if (b.description !== undefined) patch.description = String(b.description);
    if (b.thumbnailUrl !== undefined) patch.thumbnailUrl = String(b.thumbnailUrl);
    if (b.previewVideoUrl !== undefined) patch.previewVideoUrl = String(b.previewVideoUrl);
    if (b.officialTemplateUrl !== undefined) patch.officialTemplateUrl = String(b.officialTemplateUrl);

    // VN Template Code support
    if (b.templateCode !== undefined) {
      patch.templateCode = String(b.templateCode).trim() || null;
    }

    if (b.tags !== undefined) {
      patch.tags = Array.isArray(b.tags)
        ? b.tags
        : String(b.tags).split(",").map((s: string) => s.trim()).filter(Boolean);
    }

    if (b.isFeatured !== undefined) patch.isFeatured = Boolean(b.isFeatured);
    if (b.isTrending !== undefined) patch.isTrending = Boolean(b.isTrending);
    if (b.status !== undefined) patch.status = b.status === "draft" ? "draft" : "published";

    patch.updatedAt = new Date();

    const rows = await db
      .update(templates)
      .set(patch)
      .where(eq(templates.id, Number(id)))
      .returning();

    if (!rows[0]) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ item: rows[0] });
  } catch (e: unknown) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    console.error(e);
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();

    const { id } = await params;

    await db
      .delete(templates)
      .where(eq(templates.id, Number(id)));

    return NextResponse.json({ ok: true });
  } catch (e: unknown) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const url = new URL(req.url);

    if (url.searchParams.get("action") === "view") {
      const { id } = await params;

      await db
        .update(templates)
        .set({
          viewsCount: sql`${templates.viewsCount} + 1`,
        })
        .where(eq(templates.id, Number(id)));

      return NextResponse.json({ ok: true });
    }

    await requireAdmin();

    const { id } = await params;
    const b = await req.json().catch(() => ({}));

    const patch: Record<string, unknown> = {
      updatedAt: new Date(),
    };

    if (b.status) {
      patch.status = b.status === "draft" ? "draft" : "published";
    }

    if (typeof b.isTrending === "boolean") {
      patch.isTrending = b.isTrending;
    }

    if (typeof b.isFeatured === "boolean") {
      patch.isFeatured = b.isFeatured;
    }

    const rows = await db
      .update(templates)
      .set(patch)
      .where(eq(templates.id, Number(id)))
      .returning();

    return NextResponse.json({ item: rows[0] });
  } catch (e: unknown) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
