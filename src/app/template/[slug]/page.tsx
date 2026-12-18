import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CalendarDays, Eye, Tag, ArrowLeft, Flame, BadgeCheck } from "lucide-react";
import { db } from "@/db";
import { templates } from "@/db/schema";
import { eq, and, ne, desc } from "drizzle-orm";
import TemplateCard from "@/components/TemplateCard";
import UseTemplateButton from "@/components/UseTemplateButton";
import VNTemplateCode from "@/components/VNTemplateCode";
import ViewTracker from "@/components/ViewTracker";
import ShareClient from "@/components/ShareClient";
import { SITE } from "@/lib/site";
import { formatDate, formatViews } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const revalidate = 60;

async function getTemplate(slug: string) {
  const rows = await db
    .select()
    .from(templates)
    .where(and(eq(templates.slug, slug), eq(templates.status, "published")))
    .limit(1);

  return rows[0] || null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  try {
    const t = await getTemplate(slug);

    if (!t) {
      return { title: "Template not found – Khushi Templates" };
    }

    return {
      title: `${t.title} – Free ${t.platform === "vn" ? "VN" : "CapCut"} Template | Khushi Templates`,
      description:
        t.description?.slice(0, 155) ||
        `Use ${t.title} free in ${t.platform === "vn" ? "VN Video Editor" : "CapCut"}. No login, no paywall.`,
      alternates: { canonical: `/template/${t.slug}` },
      openGraph: {
        title: `${t.title} | Khushi Templates`,
        description: t.description?.slice(0, 155),
        images: t.thumbnailUrl
          ? [{ url: t.thumbnailUrl, width: 800, height: 1200, alt: t.title }]
          : [],
        type: "article",
      },
    };
  } catch {
    return { title: "Template – Khushi Templates" };
  }
}

export default async function TemplateDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let t = null;

  try {
    t = await getTemplate(slug);
  } catch {
    t = null;
  }

  if (!t) notFound();

  let related: typeof templates.$inferSelect[] = [];

  try {
    related = await db
      .select()
      .from(templates)
      .where(
        and(
          eq(templates.status, "published"),
          eq(templates.categorySlug, t.categorySlug),
          ne(templates.id, t.id)
        )
      )
      .orderBy(desc(templates.createdAt))
      .limit(4);

    if (related.length < 4) {
      const more = await db
        .select()
        .from(templates)
        .where(
          and(
            eq(templates.status, "published"),
            eq(templates.platform, t.platform),
            ne(templates.id, t.id)
          )
        )
        .orderBy(desc(templates.createdAt))
        .limit(4 - related.length);

      related = [...related, ...more];
    }
  } catch {}

  const tags: string[] = Array.isArray(t.tags) ? (t.tags as string[]) : [];
  const isCapcut = t.platform === "capcut";
  const hasVNCode = !isCapcut && Boolean(t.templateCode?.trim());
  const hasOfficialUrl = Boolean(t.officialTemplateUrl?.trim());

  return (
    <main className="mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6">
      <ViewTracker id={t.id} />

      <Link
        href="/explore"
        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[13px] font-semibold text-[#A1A1AA] transition hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" /> All templates
      </Link>

      <div className="mt-5 grid gap-6 lg:grid-cols-[380px_1fr] lg:gap-10">
        {/* Preview */}
        <div className="mx-auto w-full max-w-[380px]">
          <div className="relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#171722] shadow-[0_30px_80px_-24px_rgba(0,0,0,0.8)]">
            <div className="relative aspect-[9/16] bg-black">
              {t.previewVideoUrl ? (
                <video
                  src={t.previewVideoUrl}
                  poster={t.thumbnailUrl || undefined}
                  controls
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
              ) : t.thumbnailUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={t.thumbnailUrl}
                  alt={t.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="grid h-full w-full place-items-center bg-gradient-to-br from-[#FF4FA3]/30 to-[#A78BFA]/30">
                  <span className="font-display text-4xl font-bold text-white/60">
                    KH
                  </span>
                </div>
              )}

              <div className="pointer-events-none absolute left-3 top-3 flex gap-1.5">
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                    isCapcut
                      ? "bg-black/70 text-white backdrop-blur"
                      : "bg-[#A78BFA] text-black"
                  }`}
                >
                  {isCapcut ? "CapCut" : "VN"}
                </span>

                {t.isTrending && (
                  <span className="flex items-center gap-1 rounded-full bg-gradient-to-r from-[#FF4FA3] to-[#FF8A5C] px-3 py-1 text-[11px] font-bold uppercase text-white">
                    <Flame className="h-3 w-3" /> Trending
                  </span>
                )}
              </div>
            </div>
          </div>

          <p className="mt-3 text-center text-[12px] text-[#71717A]">
            Preview loads only when you press play — fast &amp; data-friendly.
          </p>
        </div>

        {/* Template information */}
        <div>
          <p className="text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#FF8AC2]">
            {t.category} • {isCapcut ? "CapCut" : "VN Video Editor"}
          </p>

          <h1 className="font-display mt-2 text-[clamp(1.7rem,4vw,2.6rem)] font-bold leading-tight">
            {t.title}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#A1A1AA]">
            <span className="flex items-center gap-1.5">
              <Eye className="h-4 w-4" /> {formatViews(t.viewsCount)} views
            </span>
            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" /> {formatDate(t.createdAt)}
            </span>
            <span className="flex items-center gap-1.5 text-emerald-300">
              <BadgeCheck className="h-4 w-4" /> 100% Free
            </span>
          </div>

          {t.description && (
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#D4D4D8]">
              {t.description}
            </p>
          )}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            {isCapcut || hasOfficialUrl ? (
              <UseTemplateButton
                url={t.officialTemplateUrl}
                platform={t.platform}
                title={t.title}
              />
            ) : null}

            <ShareButton title={t.title} slug={t.slug} />
          </div>

          {hasVNCode && (
            <div className="mt-5">
              <VNTemplateCode code={t.templateCode!} />
            </div>
          )}

          <p className="mt-3 text-[12.5px] leading-relaxed text-[#71717A]">
            {isCapcut
              ? "No login needed. Use the official CapCut template link to open the template."
              : hasVNCode
                ? "Copy the VN template code above, then open VN Video Editor and use the code to access the template."
                : "This VN template does not have a template code or official link added yet."}
          </p>

          {tags.length > 0 && (
            <div className="mt-6">
              <p className="flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.18em] text-white/60">
                <Tag className="h-3.5 w-3.5" /> Tags
              </p>

              <div className="mt-2.5 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/explore?q=${encodeURIComponent(tag)}`}
                    className="rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1.5 text-[13px] text-[#D4D4D8] transition hover:border-[#FF4FA3]/40 hover:text-white"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 grid gap-3 rounded-2xl border border-white/[0.08] bg-[#11111B] p-5 text-[13.5px] sm:grid-cols-3">
            <div>
              <p className="text-[#71717A]">Platform</p>
              <p className="mt-0.5 font-bold text-white">
                {isCapcut ? "CapCut" : "VN Video Editor"}
              </p>
            </div>

            <div>
              <p className="text-[#71717A]">Category</p>
              <Link
                href={`/categories/${t.categorySlug}`}
                className="mt-0.5 inline-block font-bold text-[#FF8AC2] hover:underline"
              >
                {t.category}
              </Link>
            </div>

            <div>
              <p className="text-[#71717A]">Added</p>
              <p className="mt-0.5 font-bold text-white">
                {formatDate(t.createdAt)}
              </p>
            </div>
          </div>

          {/* How to use */}
          <div className="mt-6 rounded-2xl border border-[#A78BFA]/20 bg-gradient-to-br from-[#A78BFA]/[0.08] to-transparent p-5">
            <p className="font-display text-[15px] font-bold">
              How to use (30 seconds)
            </p>

            {isCapcut ? (
              <ol className="mt-2.5 space-y-1.5 text-[13.5px] leading-relaxed text-[#A1A1AA]">
                <li>
                  1. Tap <span className="font-bold text-white">Use this template</span> above.
                </li>
                <li>2. Open the official CapCut template page or app.</li>
                <li>3. Add your photos or clips, export &amp; share. Done ✦</li>
              </ol>
            ) : (
              <ol className="mt-2.5 space-y-1.5 text-[13.5px] leading-relaxed text-[#A1A1AA]">
                <li>
                  1. Tap <span className="font-bold text-white">Copy VN Code</span> above.
                </li>
                <li>2. Open VN Video Editor and use the copied template code.</li>
                <li>3. Follow the VN app prompts to open and use the template.</li>
              </ol>
            )}
          </div>
        </div>
      </div>

      {/* Related templates */}
      {related.length > 0 && (
        <section className="mt-14">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-[0.24em] text-[#FF8AC2]">
                Keep creating
              </p>
              <h2 className="font-display mt-1 text-[clamp(1.4rem,3vw,2rem)] font-bold">
                Related templates
              </h2>
            </div>

            <Link
              href={`/categories/${t.categorySlug}`}
              className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[13px] font-semibold hover:border-[#FF4FA3]/40"
            >
              More {t.category}
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
            {related.map((r) => (
              <TemplateCard key={r.id} t={r} />
            ))}
          </div>
        </section>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "VideoObject",
            name: t.title,
            description: t.description,
            thumbnailUrl: t.thumbnailUrl ? [t.thumbnailUrl] : [],
            uploadDate: new Date(t.createdAt).toISOString(),
            contentUrl: t.previewVideoUrl || undefined,
            embedUrl: `${SITE.url}/template/${t.slug}`,
            creator: {
              "@type": "Organization",
              name: "Khushi Templates",
              url: SITE.url,
            },
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "INR",
              availability: "https://schema.org/InStock",
            },
          }),
        }}
      />
    </main>
  );
}

function ShareButton({ title, slug }: { title: string; slug: string }) {
  return <ShareClient title={title} slug={slug} />;
}
