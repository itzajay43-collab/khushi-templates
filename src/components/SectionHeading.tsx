import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function SectionHeading({
  eyebrow,
  title,
  desc,
  href,
  linkLabel = "View all",
}: {
  eyebrow: string;
  title: React.ReactNode;
  desc?: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-xl">
        <p className="text-[11.5px] font-bold uppercase tracking-[0.24em] text-[#FF8AC2]">{eyebrow}</p>
        <h2 className="font-display mt-2 text-[clamp(1.6rem,3.5vw,2.4rem)] font-bold leading-tight text-white">
          {title}
        </h2>
        {desc && <p className="mt-2 text-[14.5px] leading-relaxed text-[#A1A1AA]">{desc}</p>}
      </div>
      {href && (
        <Link
          href={href}
          className="group flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[13.5px] font-semibold text-white transition hover:border-[#FF4FA3]/40 hover:bg-[#FF4FA3]/10"
        >
          {linkLabel}
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}
