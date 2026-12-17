import Link from "next/link";
import { AtSign, Play, Send, Heart } from "lucide-react";
import Logo from "./Logo";
import { SITE } from "@/lib/site";
import NewsletterForm from "./NewsletterForm";

export default function Footer() {
  return (
    <footer className="relative mt-20 border-t border-white/[0.08] bg-[#0B0B13]">
      <div className="orb left-1/2 top-0 h-56 w-[700px] -translate-x-1/2 bg-[#FF4FA3]/10" />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-[#A1A1AA]">
              {SITE.tagline} Discover free aesthetic CapCut & VN templates — trending, cinematic and creative.
            </p>
            <div className="mt-5 flex gap-2">
              <a
                href={SITE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-[#A1A1AA] transition hover:border-[#FF4FA3]/50 hover:text-white"
              >
                <AtSign className="h-[18px] w-[18px]" />
              </a>
              <a
                href={SITE.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-[#A1A1AA] transition hover:border-[#FF4FA3]/50 hover:text-white"
              >
                <Play className="h-[18px] w-[18px]" />
              </a>
              <a
                href={SITE.social.telegram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-[#A1A1AA] transition hover:border-[#FF4FA3]/50 hover:text-white"
              >
                <Send className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          <div>
            <p className="font-display text-[13px] font-semibold tracking-[0.18em] text-white/80">EXPLORE</p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#A1A1AA]">
              {[
                ["Home", "/"],
                ["Explore", "/explore"],
                ["CapCut", "/capcut"],
                ["VN", "/vn"],
                ["Categories", "/categories"],
              ].map(([l, h]) => (
                <li key={h}>
                  <Link href={h} className="transition hover:text-white">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-[13px] font-semibold tracking-[0.18em] text-white/80">BRAND</p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#A1A1AA]">
              {[
                ["About Khushi", "/about"],
                ["Contact", "/contact"],
                ["Privacy Policy", "/privacy"],
                ["Terms & Conditions", "/terms"],
                ["Admin", "/admin"],
              ].map(([l, h]) => (
                <li key={h}>
                  <Link href={h} className="transition hover:text-white">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-[13px] font-semibold tracking-[0.18em] text-white/80">
              FRESH DROPS — FREE FOREVER
            </p>
            <p className="mt-4 text-[13.5px] leading-relaxed text-[#A1A1AA]">
              Get new templates in your inbox. No spam, no paywall. 100% free.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/[0.07] pt-6 text-[13px] text-[#71717A] sm:flex-row">
          <p>© 2026 Khushi Templates. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Made with <Heart className="h-3.5 w-3.5 fill-[#FF4FA3] text-[#FF4FA3]" /> for creators in India
          </p>
        </div>
      </div>
    </footer>
  );
}
