import type { MetadataRoute } from "next";
import { db } from "@/db";
import { templates, categories } from "@/db/schema";
import { eq } from "drizzle-orm";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = SITE.url.replace(/\/$/, "");
  const staticPages = ["", "/explore", "/capcut", "/vn", "/categories", "/about", "/contact", "/privacy", "/terms"].map(
    (p) => ({ url: `${base}${p || "/"}`, lastModified: new Date(), changeFrequency: "daily" as const, priority: p === "" ? 1 : 0.8 })
  );
  try {
    const [tRows, cRows] = await Promise.all([
      db.select({ slug: templates.slug, updatedAt: templates.updatedAt }).from(templates).where(eq(templates.status, "published")),
      db.select({ slug: categories.slug }).from(categories),
    ]);
    const tUrls = tRows.map((t) => ({
      url: `${base}/template/${t.slug}`,
      lastModified: new Date(t.updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));
    const cUrls = cRows.map((c) => ({
      url: `${base}/categories/${c.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    }));
    return [...staticPages, ...cUrls, ...tUrls];
  } catch {
    return staticPages;
  }
}
