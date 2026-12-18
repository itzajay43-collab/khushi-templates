
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { randomUUID } from "crypto";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

const IMG = ["image/jpeg", "image/png", "image/webp"];
const VID = ["video/mp4", "video/webm"];

export async function POST(req: Request) {
  try {
    await requireAdmin();

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseSecret = process.env.SUPABASE_SECRET_KEY;

    if (!supabaseUrl || !supabaseSecret) {
      return NextResponse.json(
        { error: "Supabase configuration missing" },
        { status: 500 }
      );
    }

    const body = await req.json();

    const { kind, fileName, contentType, fileSize } = body;

    if (kind !== "image" && kind !== "video") {
      return NextResponse.json(
        { error: "Invalid upload type" },
        { status: 400 }
      );
    }

    const isVideo = kind === "video";
    const allowed = isVideo ? VID : IMG;
    const maxSize = isVideo ? 50 * 1024 * 1024 : 5 * 1024 * 1024;

    if (!allowed.includes(contentType)) {
      return NextResponse.json(
        { error: "Unsupported file format" },
        { status: 400 }
      );
    }

    if (
      typeof fileSize !== "number" ||
      fileSize <= 0 ||
      fileSize > maxSize
    ) {
      return NextResponse.json(
        { error: isVideo ? "Video must be under 50MB" : "Image must be under 5MB" },
        { status: 400 }
      );
    }

    const ext =
      typeof fileName === "string"
        ? fileName.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "")
        : "";

    if (!ext) {
      return NextResponse.json(
        { error: "Invalid file name" },
        { status: 400 }
      );
    }

    const bucket = isVideo
      ? "template-previews"
      : "template-thumbnails";

    const folder = isVideo ? "videos" : "images";
    const path = `${folder}/${randomUUID()}.${ext}`;

    const supabase = createClient(supabaseUrl, supabaseSecret);

    const { data, error } = await supabase.storage
      .from(bucket)
      .createSignedUploadUrl(path);

    if (error || !data) {
      console.error("Signed URL error:", error?.message);

      return NextResponse.json(
        { error: "Could not create upload permission" },
        { status: 500 }
      );
    }

    const { data: publicData } = supabase.storage
      .from(bucket)
      .getPublicUrl(path);

    return NextResponse.json({
      success: true,
      bucket,
      path: data.path,
      token: data.token,
      url: publicData.publicUrl,
    });
  } catch (e: unknown) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    console.error("Sign upload error:", e);

    return NextResponse.json(
      { error: "Upload permission failed" },
      { status: 500 }
    );
  }
}
