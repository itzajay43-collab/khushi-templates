import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Logo({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <Link href="/" className={cn("group flex items-center gap-3", className)} aria-label="Khushi Templates home">
      <span className="relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#FF4FA3] via-[#C084FC] to-[#A78BFA] shadow-[0_8px_30px_-6px_rgba(255,79,163,0.6)]">
        <span className="font-display text-[17px] font-bold tracking-tight text-white">KH</span>
        <span className="absolute inset-0 bg-gradient-to-t from-black/20 to-white/20 opacity-60" />
        <span className="absolute -right-2 -top-2 h-6 w-6 rounded-full bg-white/25 blur-[6px]" />
      </span>
      {!compact && (
        <span className="leading-none">
          <span className="font-display block text-[15px] font-bold tracking-[0.14em] text-white">
            KHUSHI <span className="text-gradient">TEMPLATES</span>
          </span>
          <span className="mt-1 block text-[10px] font-medium tracking-[0.28em] text-[#A1A1AA]">
            EDIT • CREATE • INSPIRE
          </span>
        </span>
      )}
    </Link>
  );
}
