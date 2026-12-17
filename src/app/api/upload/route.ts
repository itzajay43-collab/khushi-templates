
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { randomUUID } from "crypto";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

const IMG = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/jpg",
];

const VID = [
  "video/mp4",
  "video/webm",
  "video/quicktime",
];

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseSecret = process.env.SUPABASE_SECRET_KEY!;

const supabase = createClient(
  supabaseUrl,
  supabaseSecret
);

export async function POST(req: Request) {
  try {
    await requireAdmin();

    if (!supabaseUrl || !supabaseSecret) {
      return NextResponse.json(
        { error: "Supabase configuration missing" },
        { status: 500 }
      );
    }

    const form = await req.formData();
    const file = form.get("file") as File | null;
    const kind = String(form.get("kind") || "image");

    if (!file) {
      return NextResponse.json(
        { error: "No file provided" },
        { status: 400 }
      );
    }

    if (kind !== "image" && kind !== "video") {
      return NextResponse.json(
        { error: "Invalid upload type" },
        { status: 400 }
      );
    }

    const isVideo = kind === "video";
    const allowed = isVideo ? VID : IMG;

    if (!allowed.includes(file.type)) {
      return NextResponse.json(
        { error: "Unsupported file format" },
        { status: 400 }
      );
    }

    const maxSize = isVideo
      ? 50 * 1024 * 1024
      : 5 * 1024 * 1024;

    if (file.size > maxSize) {
      return NextResponse.json(
        { error: isVideo ? "Video must be under 50MB" : "Image must be under 5MB" },
        { status: 400 }
      );
    }

    const ext =
      file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") ||
      (isVideo ? "mp4" : "jpg");

    const bucket = isVideo
      ? "template-previews"
      : "template-thumbnails";

    const folder = isVideo ? "videos" : "images";
    const filePath = `${folder}/${randomUUID()}.${ext}`;

    const bytes = await file.arrayBuffer();

    const { error } = await supabase.storage
      .from(bucket)
      .upload(filePath, Buffer.from(bytes), {
        contentType: file.type,
        cacheControl: "3600",
        upsert: false,
      });

    if (error) {
      console.error("Supabase upload error:", error.message);

      return NextResponse.json(
        { error: "Supabase upload failed" },
        { status: 500 }
      );
    }

    const { data } = supabase.storage
      .from(bucket)
      .getPublicUrl(filePath);

    return NextResponse.json({
      success: true,
      url: data.publicUrl,
      path: filePath,
      bucket,
    });

  } catch (e: unknown) {
    if (
      e instanceof Error &&
      e.message === "UNAUTHORIZED"
    ) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    console.error("Upload error:", e);

    return NextResponse.json(
      { error: "Upload failed" },
      { status: 500 }
    );
  }
}
