import Link from "next/link";
import { Home, Compass, Ghost } from "lucide-react";

export default function NotFound() {
  return (
    <main className="mx-auto grid min-h-[70vh] max-w-lg place-items-center px-4 text-center">
      <div>
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-gradient-to-br from-[#FF4FA3] to-[#A78BFA]">
          <Ghost className="h-8 w-8 text-white" />
        </span>
        <p className="font-display mt-6 bg-gradient-to-r from-[#FF4FA3] to-[#A78BFA] bg-clip-text text-6xl font-bold text-transparent">404</p>
        <h1 className="font-display mt-2 text-2xl font-bold">This edit got deleted ✦</h1>
        <p className="mx-auto mt-2 max-w-sm text-[14px] text-[#A1A1AA]">
          The page you&apos;re looking for moved or never existed. Let&apos;s get you back to beautiful templates.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/" className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF4FA3] to-[#A78BFA] px-6 py-3 text-[14.5px] font-bold text-white">
            <Home className="h-4 w-4" /> Back home
          </Link>
          <Link href="/explore" className="flex items-center gap-2 rounded-2xl border border-white/12 bg-white/[0.05] px-6 py-3 text-[14.5px] font-bold text-white">
            <Compass className="h-4 w-4" /> Explore templates
          </Link>
        </div>
      </div>
    </main>
  );
}
