"use client";

import { Share2, Link2 } from "lucide-react";
import { useToast } from "./Toast";

export default function ShareClient({ title, slug }: { title: string; slug: string }) {
  const toast = useToast();
  async function share() {
    const url = `${window.location.origin}/template/${slug}`;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      throw new Error("no-share");
    } catch {
      try {
        await navigator.clipboard.writeText(url);
        toast("Link copied! Share it anywhere ✦");
      } catch {
        toast("Copy this URL: " + url, "err");
      }
    }
  }
  return (
    <button
      onClick={share}
      className="flex items-center justify-center gap-2 rounded-2xl border border-white/12 bg-white/[0.05] px-6 py-4 text-[15px] font-bold text-white transition hover:border-[#FF4FA3]/40 hover:bg-white/[0.08] sm:flex-none"
    >
      <Share2 className="h-4.5 w-4.5 text-[#FF8AC2]" /> Share
    </button>
  );
}

export function CopyLink({ url }: { url: string }) {
  return (
    <span className="inline-flex items-center gap-1 text-[12px] text-[#A1A1AA]">
      <Link2 className="h-3.5 w-3.5" /> {url}
    </span>
  );
}
