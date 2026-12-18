
"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import {
  LayoutDashboard, Plus, Search, Pencil, Trash2, Eye, EyeOff, Flame, LogOut,
  Loader2, ImagePlus, Film, ExternalLink, X, Check,
} from "lucide-react";
import { useToast } from "@/components/Toast";
import Logo from "@/components/Logo";
import { cn } from "@/lib/utils";
import { slugify } from "@/lib/site";
import type { Template } from "@/db/schema";

type Stats = {
  total: number;
  capcut: number;
  vn: number;
  views: number;
  latest: Template[];
};

const EMPTY = {
  title: "",
  slug: "",
  platform: "capcut",
  category: "Trending",
  categorySlug: "trending",
  description: "",
  thumbnailUrl: "",
  previewVideoUrl: "",
  officialTemplateUrl: "",
  templateCode: "",
  tags: "",
  isFeatured: false,
  isTrending: false,
  status: "published",
};

export default function AdminPage() {
  const toast = useToast();

  const [authed, setAuthed] = useState<boolean | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  const [stats, setStats] = useState<Stats | null>(null);
  const [items, setItems] = useState<Template[]>([]);
  const [total, setTotal] = useState(0);
  const [q, setQ] = useState("");
  const [fPlatform, setFPlatform] = useState("all");
  const [fStatus, setFStatus] = useState("all");
  const [loading, setLoading] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Template | null>(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<"thumb" | "video" | null>(null);

  useEffect(() => {
    fetch("/api/admin/me")
      .then(async (r) => {
        if (r.ok) {
          const j = await r.json();

          if (j.admin) {
            setAuthed(true);
            loadAll();
            return;
          }
        }

        setAuthed(false);
      })
      .catch(() => setAuthed(false));

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function loadAll() {
    setLoading(true);

    try {
      const [s, list] = await Promise.all([
        fetch("/api/admin/stats")
          .then((r) => r.json())
          .catch(() => null),

        fetch(
          `/api/templates?status=all&limit=48&page=1&q=${encodeURIComponent(q)}&platform=${fPlatform}&sort=newest`
        ).then((r) => r.json()),
      ]);

      if (s && !s.error) setStats(s);

      setItems(list.items || []);
      setTotal(list.total || 0);
    } catch {
      toast("Failed to load dashboard", "err");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (authed) {
      const t = setTimeout(loadAll, 350);

      return () => clearTimeout(t);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, fPlatform, fStatus]);

  const filtered = items.filter((t) =>
    fStatus === "all" ? true : t.status === fStatus
  );

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setLoginLoading(true);

    try {
      const r = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const j = await r.json();

      if (!r.ok) {
        throw new Error(j.error || "Login failed");
      }

      setAuthed(true);
      toast("Welcome back, Admin ✦");
      loadAll();
    } catch (err: unknown) {
      toast(
        err instanceof Error ? err.message : "Login failed",
        "err"
      );
    } finally {
      setLoginLoading(false);
    }
  }

  async function logout() {
    await fetch("/api/admin/logout", {
      method: "POST",
    });

    setAuthed(false);
    setEmail("");
    setPassword("");
  }

  function openAdd() {
    setEditing(null);
    setForm(EMPTY);
    setShowForm(true);
  }

  function openEdit(t: Template) {
    setEditing(t);

    setForm({
      title: t.title,
      slug: t.slug,
      platform: t.platform,
      category: t.category,
      categorySlug: t.categorySlug,
      description: t.description || "",
      thumbnailUrl: t.thumbnailUrl || "",
      previewVideoUrl: t.previewVideoUrl || "",
      officialTemplateUrl: t.officialTemplateUrl || "",
      templateCode: t.templateCode || "",
      tags: Array.isArray(t.tags)
        ? (t.tags as string[]).join(", ")
        : "",
      isFeatured: t.isFeatured,
      isTrending: t.isTrending,
      status: t.status,
    });

    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  // Direct signed upload to Supabase
  async function uploadFile(file: File, kind: "thumb" | "video") {
    setUploading(kind);

    try {
      const uploadKind = kind === "video" ? "video" : "image";

      const supabaseUrl =
        process.env.NEXT_PUBLIC_SUPABASE_URL;

      const publishableKey =
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

      if (!supabaseUrl || !publishableKey) {
        throw new Error(
          "Supabase browser configuration missing"
        );
      }

      const allowedTypes =
        uploadKind === "video"
          ? ["video/mp4", "video/webm"]
          : ["image/jpeg", "image/png", "image/webp"];

      const maxSize =
        uploadKind === "video"
          ? 50 * 1024 * 1024
          : 5 * 1024 * 1024;

      if (!allowedTypes.includes(file.type)) {
        throw new Error("Unsupported file format");
      }

      if (file.size <= 0 || file.size > maxSize) {
        throw new Error(
          uploadKind === "video"
            ? "Video must be under 50MB"
            : "Image must be under 5MB"
        );
      }

      // Step 1: Request signed upload permission
      const signResponse = await fetch("/api/upload/sign", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          kind: uploadKind,
          fileName: file.name,
          contentType: file.type,
          fileSize: file.size,
        }),
      });

      const signData = await signResponse.json();

      if (!signResponse.ok) {
        throw new Error(
          signData.error || "Could not authorize upload"
        );
      }

      // Step 2: Create browser Supabase client
      const supabase = createClient(
        supabaseUrl,
        publishableKey
      );

      // Step 3: Upload directly to Storage
      const { error } = await supabase.storage
        .from(signData.bucket)
        .uploadToSignedUrl(
          signData.path,
          signData.token,
          file,
          {
            contentType: file.type,
            cacheControl: "3600",
          }
        );

      if (error) {
        throw new Error(
          error.message || "Supabase upload failed"
        );
      }

      // Step 4: Automatically fill URL
      if (kind === "thumb") {
        setForm((f) => ({
          ...f,
          thumbnailUrl: signData.url,
        }));
      } else {
        setForm((f) => ({
          ...f,
          previewVideoUrl: signData.url,
        }));
      }

      toast("Uploaded successfully ✦");
    } catch (err: unknown) {
      toast(
        err instanceof Error ? err.message : "Upload failed",
        "err"
      );
    } finally {
      setUploading(null);
    }
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();

    if (!form.title.trim()) {
      return toast("Title is required", "err");
    }

    setSaving(true);

    try {
      const payload = {
        ...form,
        slug: (
          form.slug.trim() || slugify(form.title)
        ).toLowerCase(),

        categorySlug: (
          form.categorySlug.trim() || slugify(form.category)
        ).toLowerCase(),

        tags: form.tags
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      };

      const url = editing
        ? `/api/templates/${editing.id}`
        : "/api/templates";

      const method = editing ? "PUT" : "POST";

      const r = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const j = await r.json();

      if (!r.ok) {
        throw new Error(j.error || "Save failed");
      }

      toast(
        editing
          ? "Template updated ✦"
          : "Template published ✦"
      );

      setShowForm(false);
      loadAll();
    } catch (err: unknown) {
      toast(
        err instanceof Error ? err.message : "Save failed",
        "err"
      );
    } finally {
      setSaving(false);
    }
  }

  async function togglePublish(t: Template) {
    try {
      const r = await fetch(`/api/templates/${t.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status:
            t.status === "published"
              ? "draft"
              : "published",
        }),
      });

      if (!r.ok) throw new Error("Failed");

      toast(
        t.status === "published"
          ? "Moved to drafts"
          : "Published ✦"
      );

      loadAll();
    } catch {
      toast("Action failed", "err");
    }
  }

  async function toggleTrending(t: Template) {
    try {
      const r = await fetch(`/api/templates/${t.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          isTrending: !t.isTrending,
        }),
      });

      if (!r.ok) throw new Error("Failed");

      toast(
        !t.isTrending
          ? "Marked trending 🔥"
          : "Removed from trending"
      );

      loadAll();
    } catch {
      toast("Action failed", "err");
    }
  }

  async function remove(t: Template) {
    if (
      !confirm(
        `Delete "${t.title}" permanently?`
      )
    ) {
      return;
    }

    try {
      const r = await fetch(
        `/api/templates/${t.id}`,
        { method: "DELETE" }
      );

      if (!r.ok) throw new Error("Failed");

      toast("Deleted");
      loadAll();
    } catch {
      toast("Delete failed", "err");
    }
  }

  if (authed === null) {
    return (
      <main className="grid min-h-[70vh] place-items-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#FF4FA3]" />
      </main>
    );
  }

  if (!authed) {
    return (
      <main className="mx-auto grid min-h-[75vh] max-w-md place-items-center px-4">
        <form
          onSubmit={login}
          className="w-full rounded-3xl border border-white/10 bg-[#11111B] p-8"
        >
          <Logo className="justify-center" />

          <h1 className="font-display mt-5 text-center text-2xl font-bold">
            Admin Login
          </h1>

          <p className="mt-1 text-center text-[13px] text-[#A1A1AA]">
            Secure area — authorized team only.
          </p>

          <label className="mt-6 block text-[13px] font-semibold text-white/80">
            Email
          </label>

          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            required
            placeholder="admin@khushi.templates"
            className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#09090F] px-4 py-3 text-sm text-white placeholder:text-[#71717A] focus:border-[#FF4FA3]/50 focus:outline-none"
          />

          <label className="mt-4 block text-[13px] font-semibold text-white/80">
            Password
          </label>

          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            required
            placeholder="••••••••"
            className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#09090F] px-4 py-3 text-sm text-white placeholder:text-[#71717A] focus:border-[#FF4FA3]/50 focus:outline-none"
          />

          <button
            disabled={loginLoading}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF4FA3] to-[#A78BFA] py-3.5 text-[15px] font-bold text-white disabled:opacity-60"
          >
            {loginLoading && (
              <Loader2 className="h-4 w-4 animate-spin" />
            )}
            {loginLoading
              ? "Signing in…"
              : "Sign in securely"}
          </button>

          <p className="mt-4 text-center text-[12px] text-[#71717A]">
            Set ADMIN_EMAIL / ADMIN_PASSWORD in Vercel env vars for production.
          </p>
        </form>
      </main>
    );
  }

  const input =
    "w-full rounded-xl border border-white/10 bg-[#09090F] px-4 py-2.5 text-[14px] text-white placeholder:text-[#71717A] focus:border-[#FF4FA3]/50 focus:outline-none";

  return (
    <main className="mx-auto max-w-7xl px-4 pb-12 pt-6 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-[#FF4FA3] to-[#A78BFA]">
            <LayoutDashboard className="h-5 w-5 text-white" />
          </span>

          <div>
            <h1 className="font-display text-2xl font-bold">
              Dashboard
            </h1>

            <p className="text-[13px] text-[#A1A1AA]">
              Manage templates without touching code.
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={openAdd}
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FF4FA3] to-[#A78BFA] px-4 py-2.5 text-[14px] font-bold text-white"
          >
            <Plus className="h-4 w-4" />
            Add template
          </button>

          <button
            onClick={logout}
            className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-2.5 text-[14px] font-semibold text-[#A1A1AA] hover:text-white"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { l: "Published total", v: stats?.total ?? "—" },
          { l: "CapCut", v: stats?.capcut ?? "—" },
          { l: "VN", v: stats?.vn ?? "—" },
          { l: "Total views", v: stats?.views ?? "—" },
        ].map((s) => (
          <div
            key={s.l}
            className="rounded-2xl border border-white/[0.08] bg-[#11111B] p-5"
          >
            <p className="font-display text-3xl font-bold">
              {s.v}
            </p>

            <p className="mt-1 text-[13px] text-[#A1A1AA]">
              {s.l}
            </p>
          </div>
        ))}
      </div>

      {/* Template Form */}
      {showForm && (
        <form
          onSubmit={save}
          className="mt-6 rounded-3xl border border-[#FF4FA3]/25 bg-[#11111B] p-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold">
              {editing ? "Edit template" : "Add new template"}
            </h2>

            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="grid h-9 w-9 place-items-center rounded-full bg-white/[0.06]"
              aria-label="Close form"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <div>
              <label className="text-[12.5px] font-semibold text-white/70">
                Title *
              </label>

              <input
                className={input}
                value={form.title}
                onChange={(e) =>
                  setForm({
                    ...form,
                    title: e.target.value,
                    slug:
                      form.slug || slugify(e.target.value),
                  })
                }
                placeholder="Neon Attitude Beat Sync"
                required
              />
            </div>

            <div>
              <label className="text-[12.5px] font-semibold text-white/70">
                Slug *
              </label>

              <input
                className={input}
                value={form.slug}
                onChange={(e) =>
                  setForm({
                    ...form,
                    slug: e.target.value
                      .toLowerCase()
                      .replace(/\s+/g, "-"),
                  })
                }
                placeholder="neon-attitude-beat-sync"
                required
              />
            </div>

            <div>
              <label className="text-[12.5px] font-semibold text-white/70">
                Platform
              </label>

              <select
                className={input}
                value={form.platform}
                onChange={(e) =>
                  setForm({
                    ...form,
                    platform: e.target.value,
                  })
                }
              >
                <option value="capcut" className="bg-[#171722]">
                  CapCut
                </option>
                <option value="vn" className="bg-[#171722]">
                  VN
                </option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[12.5px] font-semibold text-white/70">
                  Category
                </label>

                <input
                  className={input}
                  value={form.category}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      category: e.target.value,
                      categorySlug: slugify(e.target.value),
                    })
                  }
                  placeholder="Trending"
                />
              </div>

              <div>
                <label className="text-[12.5px] font-semibold text-white/70">
                  Category slug
                </label>

                <input
                  className={input}
                  value={form.categorySlug}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      categorySlug: e.target.value,
                    })
                  }
                  placeholder="trending"
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="text-[12.5px] font-semibold text-white/70">
                Description
              </label>

              <textarea
                className={`${input} min-h-[90px]`}
                value={form.description}
                onChange={(e) =>
                  setForm({
                    ...form,
                    description: e.target.value,
                  })
                }
                placeholder="Short, catchy description — what vibe, what audio, best for…"
              />
            </div>

            {/* Thumbnail Upload */}
            <div>
              <label className="text-[12.5px] font-semibold text-white/70">
                Thumbnail (9:16, JPG/PNG/WebP ≤5MB)
              </label>

              <div className="mt-1.5 flex gap-2">
                <input
                  className={input}
                  value={form.thumbnailUrl}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      thumbnailUrl: e.target.value,
                    })
                  }
                  placeholder="https://… or /uploads/…"
                />

                <label
                  className="grid h-[42px] w-[46px] shrink-0 cursor-pointer place-items-center rounded-xl bg-white/[0.07] hover:bg-white/[0.12]"
                  title="Upload thumbnail"
                >
                  {uploading === "thumb" ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <ImagePlus className="h-4 w-4" />
                  )}

                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    disabled={uploading !== null}
                    onChange={(e) => {
                      const file = e.target.files?.[0];

                      if (file) {
                        uploadFile(file, "thumb");
                      }

                      e.currentTarget.value = "";
                    }}
                  />
                </label>
              </div>

              {form.thumbnailUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={form.thumbnailUrl}
                  alt="Thumbnail preview"
                  className="mt-2 h-24 w-14 rounded-lg object-cover"
                />
              )}
            </div>

            {/* Preview Video Upload */}
            <div>
              <label className="text-[12.5px] font-semibold text-white/70">
                Preview video (MP4/WebM ≤50MB)
              </label>

              <div className="mt-1.5 flex gap-2">
                <input
                  className={input}
                  value={form.previewVideoUrl}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      previewVideoUrl: e.target.value,
                    })
                  }
                  placeholder="https://… or /uploads/…"
                />

                <label
                  className="grid h-[42px] w-[46px] shrink-0 cursor-pointer place-items-center rounded-xl bg-white/[0.07] hover:bg-white/[0.12]"
                  title="Upload video"
                >
                  {uploading === "video" ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Film className="h-4 w-4" />
                  )}

                  <input
                    type="file"
                    accept="video/mp4,video/webm"
                    className="hidden"
                    disabled={uploading !== null}
                    onChange={(e) => {
                      const file = e.target.files?.[0];

                      if (file) {
                        uploadFile(file, "video");
                      }

                      e.currentTarget.value = "";
                    }}
                  />
                </label>
              </div>
            </div>

            <div>
              <label className="text-[12.5px] font-semibold text-white/70">
                Official template URL (real CapCut/VN link) *
              </label>

              <input
                className={input}
                value={form.officialTemplateUrl}
                onChange={(e) =>
                  setForm({
                    ...form,
                    officialTemplateUrl: e.target.value,
                  })
                }
                placeholder="https://www.capcut.com/t/…"
              />
            </div>

            <div>
              <label className="text-[12.5px] font-semibold text-white/70">
                VN Template Code (VN templates only)
              </label>

              <input
                className={input}
                value={form.templateCode}
                onChange={(e) =>
                  setForm({
                    ...form,
                    templateCode: e.target.value,
                  })
                }
                placeholder="VN://template?id=940628"
              />
              <p className="mt-1 text-[11px] text-[#A1A1AA]">
                Paste the VN template code or deep link here.
              </p>
            </div>

            <div>
              <label className="text-[12.5px] font-semibold text-white/70">
                Tags (comma separated)
              </label>

              <input
                className={input}
                value={form.tags}
                onChange={(e) =>
                  setForm({
                    ...form,
                    tags: e.target.value,
                  })
                }
                placeholder="beat-sync, attitude, trending"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-[14px]">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.isTrending}
                onChange={(e) =>
                  setForm({
                    ...form,
                    isTrending: e.target.checked,
                  })
                }
                className="h-4 w-4 accent-[#FF4FA3]"
              />
              Trending 🔥
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.isFeatured}
                onChange={(e) =>
                  setForm({
                    ...form,
                    isFeatured: e.target.checked,
                  })
                }
                className="h-4 w-4 accent-[#A78BFA]"
              />
              Featured
            </label>

            <select
              value={form.status}
              onChange={(e) =>
                setForm({
                  ...form,
                  status: e.target.value,
                })
              }
              className="rounded-xl border border-white/10 bg-[#09090F] px-3 py-2 text-[13.5px]"
            >
              <option value="published" className="bg-[#171722]">
                Published
              </option>
              <option value="draft" className="bg-[#171722]">
                Draft
              </option>
            </select>

            <button
              disabled={saving || uploading !== null}
              className="ml-auto flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF4FA3] to-[#A78BFA] px-6 py-2.5 font-bold text-white disabled:opacity-60"
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Check className="h-4 w-4" />
              )}

              {saving
                ? "Saving…"
                : editing
                  ? "Save changes"
                  : "Publish template"}
            </button>
          </div>
        </form>
      )}

      {/* Filters */}
      <div className="mt-6 flex flex-wrap items-center gap-2 rounded-2xl border border-white/[0.07] bg-[#11111B] p-3">
        <div className="flex flex-1 items-center gap-2 rounded-xl bg-[#09090F] px-3.5 py-2.5">
          <Search className="h-4 w-4 shrink-0 text-[#A1A1AA]" />

          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search templates…"
            className="w-full bg-transparent text-sm text-white placeholder:text-[#71717A] focus:outline-none"
          />
        </div>

        <select
          value={fPlatform}
          onChange={(e) => setFPlatform(e.target.value)}
          className="rounded-xl border border-white/10 bg-[#09090F] px-3 py-2.5 text-[13px]"
        >
          <option value="all" className="bg-[#171722]">
            All platforms
          </option>
          <option value="capcut" className="bg-[#171722]">
            CapCut
          </option>
          <option value="vn" className="bg-[#171722]">
            VN
          </option>
        </select>

        <select
          value={fStatus}
          onChange={(e) => setFStatus(e.target.value)}
          className="rounded-xl border border-white/10 bg-[#09090F] px-3 py-2.5 text-[13px]"
        >
          <option value="all" className="bg-[#171722]">
            All status
          </option>
          <option value="published" className="bg-[#171722]">
            Published
          </option>
          <option value="draft" className="bg-[#171722]">
            Draft
          </option>
        </select>

        <span className="px-2 text-[13px] text-[#A1A1AA]">
          {total} templates
        </span>
      </div>

      {/* Template List */}
      <div className="mt-4 overflow-hidden rounded-2xl border border-white/[0.08]">
        {loading ? (
          <div className="grid place-items-center bg-[#11111B] py-16">
            <Loader2 className="h-7 w-7 animate-spin text-[#FF4FA3]" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-[#11111B] p-12 text-center text-sm text-[#A1A1AA]">
            No templates match. Click “Add template” to create your first one.
          </div>
        ) : (
          <div className="divide-y divide-white/[0.06] bg-[#11111B]">
            {filtered.map((t) => (
              <div
                key={t.id}
                className="flex items-center gap-3 p-3.5 sm:gap-4 sm:p-4"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {t.thumbnailUrl ? (
                  <img
                    src={t.thumbnailUrl}
                    alt=""
                    className="h-16 w-10 shrink-0 rounded-lg object-cover"
                  />
                ) : (
                  <span className="grid h-16 w-10 shrink-0 place-items-center rounded-lg bg-white/[0.06] text-[10px] font-bold">
                    KH
                  </span>
                )}

                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14.5px] font-bold">
                    {t.title}
                  </p>

                  <p className="mt-0.5 flex flex-wrap items-center gap-2 text-[12px] text-[#A1A1AA]">
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[10.5px] font-bold uppercase",
                        t.platform === "vn"
                          ? "bg-[#A78BFA]/20 text-[#C4B5FD]"
                          : "bg-white/[0.07] text-white/80"
                      )}
                    >
                      {t.platform}
                    </span>

                    <span className="capitalize">
                      {t.category}
                    </span>

                    <span>•</span>

                    <span>{t.viewsCount} views</span>

                    {t.isTrending && (
                      <span className="flex items-center gap-0.5 font-bold text-[#FF8AC2]">
                        <Flame className="h-3 w-3" />
                        Trending
                      </span>
                    )}

                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[10.5px] font-bold uppercase",
                        t.status === "published"
                          ? "bg-emerald-400/15 text-emerald-300"
                          : "bg-amber-400/15 text-amber-300"
                      )}
                    >
                      {t.status}
                    </span>
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <a
                    href={`/template/${t.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid h-9 w-9 place-items-center rounded-xl bg-white/[0.06] hover:bg-white/[0.12]"
                    title="View live"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>

                  <button
                    onClick={() => toggleTrending(t)}
                    className={cn(
                      "grid h-9 w-9 place-items-center rounded-xl",
                      t.isTrending
                        ? "bg-[#FF4FA3]/20 text-[#FF8AC2]"
                        : "bg-white/[0.06] text-[#A1A1AA] hover:text-white"
                    )}
                    title="Toggle trending"
                  >
                    <Flame className="h-4 w-4" />
                  </button>

                  <button
                    onClick={() => togglePublish(t)}
                    className="grid h-9 w-9 place-items-center rounded-xl bg-white/[0.06] hover:bg-white/[0.12]"
                    title={
                      t.status === "published"
                        ? "Unpublish"
                        : "Publish"
                    }
                  >
                    {t.status === "published" ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>

                  <button
                    onClick={() => openEdit(t)}
                    className="grid h-9 w-9 place-items-center rounded-xl bg-white/[0.06] hover:bg-white/[0.12]"
                    title="Edit"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>

                  <button
                    onClick={() => remove(t)}
                    className="grid h-9 w-9 place-items-center rounded-xl bg-rose-500/10 text-rose-300 hover:bg-rose-500/20"
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
