"use client";

import { ExternalLink } from "lucide-react";
import { useToast } from "./Toast";

export default function UseTemplateButton({ url, platform, title }: { url: string; platform: string; title: string }) {
  const toast = useToast();
  const hasLink = Boolean(url && url.startsWith("http"));

  function handle(e: React.MouseEvent) {
    if (!hasLink) {
      e.preventDefault();
      toast("Official link is being added — check back very soon!", "err");
    }
  }

  if (!hasLink) {
    return (
      <button
        onClick={handle}
        className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-white/[0.07] px-6 py-4 text-[15px] font-bold text-white/70"
      >
        <ExternalLink className="h-4.5 w-4.5" /> Link coming soon
      </button>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer sponsored"
      onClick={() => toast(`Opening ${title} in ${platform === "vn" ? "VN" : "CapCut"}…`)}
      className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF4FA3] to-[#A78BFA] px-6 py-4 text-[15px] font-bold text-white shadow-[0_16px_40px_-12px_rgba(255,79,163,0.7)] transition hover:brightness-110"
    >
      <ExternalLink className="h-4.5 w-4.5" /> USE THIS TEMPLATE — FREE
    </a>
  );
}
