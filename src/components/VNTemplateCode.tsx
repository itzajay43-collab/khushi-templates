"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function VNTemplateCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
      window.prompt("Copy this VN template code:", code);
    }
  }

  return (
    <div className="rounded-2xl border border-[#A78BFA]/25 bg-[#A78BFA]/[0.07] p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#C4B5FD]">
            VN Template Code
          </p>
          <p className="mt-1 break-all font-mono text-[14px] text-white">
            {code}
          </p>
        </div>

        <button
          type="button"
          onClick={copyCode}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#A78BFA] to-[#FF4FA3] px-4 py-2.5 text-[13px] font-bold text-white transition hover:opacity-90"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              Copy VN Code
            </>
          )}
        </button>
      </div>
    </div>
  );
}
