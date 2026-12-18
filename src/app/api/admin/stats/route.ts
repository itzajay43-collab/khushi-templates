
import { NextResponse } from "next/server";
import { db } from "@/db";
import { templates } from "@/db/schema";
import { eq, and, sql, desc } from "drizzle-orm";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await requireAdmin();

    const [total, capcut, vn, views, latest] = await Promise.all([
      db.select({ c: sql<number>`count(*)::int` })
        .from(templates)
        .where(eq(templates.status, "published")),

      db.select({ c: sql<number>`count(*)::int` })
        .from(templates)
        .where(
          and(
            eq(templates.status, "published"),
            eq(templates.platform, "capcut")
          )
        ),

      db.select({ c: sql<number>`count(*)::int` })
        .from(templates)
        .where(
          and(
            eq(templates.status, "published"),
            eq(templates.platform, "vn")
          )
        ),

      db.select({
        s: sql<number>`coalesce(sum(${templates.viewsCount}), 0)::int`
      }).from(templates),

      db.select()
        .from(templates)
        .orderBy(desc(templates.createdAt))
        .limit(5),
    ]);

    return NextResponse.json({
      total: total[0]?.c ?? 0,
      capcut: capcut[0]?.c ?? 0,
      vn: vn[0]?.c ?? 0,
      views: views[0]?.s ?? 0,
      latest,
    });
  } catch (e: unknown) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    console.error("Admin stats error:", e);

    return NextResponse.json(
      { error: "Failed" },
      { status: 500 }
    );
  }
}
