export const SITE = {
  name: "Khushi Templates",
  short: "KHUSHI TEMPLATES",
  tagline: "Edit Your Moments. Create Your Style.",
  description:
    "Explore free CapCut and VN video editing templates at Khushi Templates. Discover trending, aesthetic, cinematic and creative templates for your next video.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://khushi-templates.vercel.app",
  social: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://instagram.com/khushi.templates",
    youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL || "https://youtube.com/@khushitemplates",
    telegram: process.env.NEXT_PUBLIC_TELEGRAM_URL || "https://t.me/khushitemplates",
  },
  adminEmail: process.env.ADMIN_EMAIL || "admin@khushi.templates",
};

export const CATEGORY_META: Record<string, { blurb: string; gradient: string }> = {
  trending: { blurb: "What everyone is editing right now", gradient: "from-[#FF4FA3] to-[#FF8AC2]" },
  romantic: { blurb: "Soft love stories & dreamy couples", gradient: "from-[#FB7185] to-[#FDA4AF]" },
  attitude: { blurb: "Bold entries & savage transitions", gradient: "from-[#F59E0B] to-[#EF4444]" },
  cinematic: { blurb: "Film-grade colour & slow drama", gradient: "from-[#6366F1] to-[#A78BFA]" },
  birthday: { blurb: "Celebrate with confetti edits", gradient: "from-[#F472B6] to-[#FB923C]" },
  travel: { blurb: "Wanderlust reels & vlogs", gradient: "from-[#22D3EE] to-[#34D399]" },
  aesthetic: { blurb: "Clean, soft, Pinterest vibes", gradient: "from-[#A78BFA] to-[#F0ABFC]" },
  "slow-motion": { blurb: "Smooth velocity & silky slow-mo", gradient: "from-[#60A5FA] to-[#A78BFA]" },
  couple: { blurb: "Made for two", gradient: "from-[#FF4FA3] to-[#A78BFA]" },
  "beat-sync": { blurb: "Drops that hit on every beat", gradient: "from-[#A3E635] to-[#22D3EE]" },
  "sad-emotional": { blurb: "Heartfelt lyrics & moods", gradient: "from-[#64748B] to-[#A78BFA]" },
  "festival-special": { blurb: "Diwali • Holi • Eid • Christmas", gradient: "from-[#FBBF24] to-[#FF4FA3]" },
};

export const PLATFORMS = [
  { id: "capcut", label: "CapCut", desc: "Trending one-tap edits" },
  { id: "vn", label: "VN", desc: "Cinematic pro timelines" },
] as const;

export function slugify(s: string) {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}
