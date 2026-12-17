
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Search, Menu, X, Compass, Sparkles } from "lucide-react";
import Logo from "./Logo";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/explore", label: "Explore" },
  { href: "/capcut", label: "CapCut" },
  { href: "/vn", label: "VN" },
  { href: "/categories", label: "Categories" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [q, setQ] = useState("");

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 12);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "glass border-b border-white/[0.08] py-2.5" : "bg-transparent py-4"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {LINKS.map((l) => {
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "rounded-full px-4 py-2 text-[14px] font-medium transition",
                  active ? "bg-white/[0.08] text-white" : "text-[#A1A1AA] hover:bg-white/[0.05] hover:text-white"
                )}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <form
            className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-2 md:flex"
            onSubmit={(e) => {
              e.preventDefault();
              router.push(`/explore?q=${encodeURIComponent(q)}`);
            }}
            role="search"
          >
            <Search className="h-4 w-4 text-[#A1A1AA]" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search templates…"
              className="w-36 bg-transparent text-sm text-white placeholder:text-[#71717A] focus:outline-none lg:w-44"
              aria-label="Search templates"
            />
          </form>

          <Link
            href="/explore"
            className="hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF4FA3] to-[#A78BFA] px-4 py-2 text-[13.5px] font-semibold text-white shadow-[0_8px_24px_-8px_rgba(255,79,163,0.7)] transition hover:brightness-110 sm:inline-flex"
          >
            <Compass className="h-4 w-4" /> Explore
          </Link>

          <button
            onClick={() => setOpen(!open)}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.05] text-white lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mx-4 mt-3 overflow-hidden rounded-2xl border border-white/10 bg-[#11111B]/95 p-3 backdrop-blur-xl lg:hidden">
          <form
            className="mb-2 flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-3.5 py-2.5"
            onSubmit={(e) => {
              e.preventDefault();
              setOpen(false);
              router.push(`/explore?q=${encodeURIComponent(q)}`);
            }}
          >
            <Search className="h-4 w-4 shrink-0 text-[#A1A1AA]" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search romantic, beat sync…"
              className="w-full bg-transparent text-sm text-white placeholder:text-[#71717A] focus:outline-none"
              aria-label="Search templates"
            />
          </form>

          <div className="grid gap-1">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium",
                  pathname === l.href || (l.href !== "/" && pathname.startsWith(l.href))
                    ? "bg-gradient-to-r from-[#FF4FA3]/15 to-[#A78BFA]/15 text-white"
                    : "text-[#A1A1AA]"
                )}
              >
                {l.label}
                <Sparkles className="h-3.5 w-3.5 opacity-40" />
              </Link>
            ))}

            <Link
              href="/explore"
              className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF4FA3] to-[#A78BFA] px-4 py-3 text-[15px] font-semibold text-white"
            >
              <Compass className="h-4 w-4" /> Explore Templates
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
