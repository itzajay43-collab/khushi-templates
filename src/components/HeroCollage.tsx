"use client";

import { motion } from "framer-motion";
import { Play, Scissors, Wand2, Music4, Clapperboard } from "lucide-react";

const CARDS = [
  {
    img: "https://images.pexels.com/photos/15474478/pexels-photo-15474478.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    label: "Neon Attitude",
    tag: "CapCut • Trending",
    rot: "-6deg",
    delay: "0s",
  },
  {
    img: "https://images.pexels.com/photos/27948201/pexels-photo-27948201.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    label: "Midnight Couple",
    tag: "VN • Cinematic",
    rot: "4deg",
    delay: "1.2s",
  },
  {
    img: "https://images.pexels.com/photos/12945178/pexels-photo-12945178.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    label: "Dreamy Glow",
    tag: "CapCut • Aesthetic",
    rot: "-3deg",
    delay: "0.6s",
  },
];

export default function HeroCollage() {
  return (
    <div className="relative mx-auto flex max-w-[520px] items-end justify-center gap-3 sm:gap-4" aria-hidden={false}>
      {/* glow */}
      <div className="orb left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 bg-[#FF4FA3]/25" />
      <div className="orb bottom-0 right-6 h-48 w-48 bg-[#A78BFA]/25" />

      {CARDS.map((c, i) => (
        <motion.div
          key={c.label}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 * i + 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className={`animate-floaty relative w-1/3 overflow-hidden rounded-[1.4rem] border border-white/15 bg-[#171722] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] ${
            i === 1 ? "z-10 -translate-y-4 scale-[1.06]" : "opacity-95"
          }`}
          style={{ ["--rot" as string]: c.rot, animationDelay: c.delay }}
        >
          <div className="relative aspect-[9/16]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.img} alt={c.label} className="h-full w-full object-cover" loading="eager" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10" />
            {/* timeline bar */}
            <div className="absolute inset-x-2.5 top-2.5 flex gap-1">
              {[0, 1, 2, 3].map((b) => (
                <span key={b} className={`h-0.5 flex-1 rounded-full ${b === 0 ? "bg-white" : "bg-white/30"}`} />
              ))}
            </div>
            <div className="absolute inset-x-2.5 bottom-2.5">
              <p className="rounded-full bg-black/55 px-2 py-1 text-center text-[9px] font-bold uppercase tracking-wider text-white backdrop-blur">
                {c.tag}
              </p>
              <p className="font-display mt-1.5 text-center text-[12px] font-bold text-white">{c.label}</p>
              <div className="mx-auto mt-1.5 grid h-7 w-7 place-items-center rounded-full bg-gradient-to-r from-[#FF4FA3] to-[#A78BFA]">
                <Play className="ml-px h-3 w-3 fill-white text-white" />
              </div>
            </div>
          </div>
        </motion.div>
      ))}

      {/* floating chips */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9 }}
        className="glass absolute -left-2 top-8 flex items-center gap-2 rounded-2xl border border-white/10 px-3 py-2 sm:left-0"
      >
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-[#FF4FA3] to-[#FF8A5C] text-white">
          <Scissors className="h-4 w-4" />
        </span>
        <span>
          <span className="block text-[12px] font-bold text-white">1-tap edits</span>
          <span className="block text-[10.5px] text-[#A1A1AA]">CapCut ready</span>
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.05 }}
        className="glass absolute -right-2 top-1/3 flex items-center gap-2 rounded-2xl border border-white/10 px-3 py-2 sm:right-0"
      >
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-[#A78BFA] to-[#6366F1] text-white">
          <Clapperboard className="h-4 w-4" />
        </span>
        <span>
          <span className="block text-[12px] font-bold text-white">Cinematic VN</span>
          <span className="block text-[10.5px] text-[#A1A1AA]">Pro timelines</span>
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2 }}
        className="glass absolute bottom-10 left-2 flex items-center gap-2 rounded-2xl border border-white/10 px-3 py-2"
      >
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-[#22D3EE] to-[#34D399] text-white">
          <Music4 className="h-4 w-4" />
        </span>
        <span>
          <span className="block text-[12px] font-bold text-white">Beat sync</span>
          <span className="block text-[10.5px] text-[#A1A1AA]">Drops on point</span>
        </span>
      </motion.div>

      <div className="glass absolute bottom-2 right-2 hidden items-center gap-2 rounded-2xl border border-white/10 px-3 py-2 sm:flex">
        <Wand2 className="h-4 w-4 text-[#FF8AC2]" />
        <span className="text-[11.5px] font-semibold text-white">100% Free • No login</span>
      </div>
    </div>
  );
}
