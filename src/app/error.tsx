"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Compass,
  MessageCircle,
  RefreshCw,
} from "lucide-react";
import { buildGeneralEnquiryUrl } from "@/lib/whatsapp";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error("Route error boundary caught:", error);
  }, [error]);

  return (
    <div className="pt-28 pb-20 sm:pt-32 sm:pb-24 bg-[#ffffff] min-h-[75vh] flex items-center">
      <div className="mx-auto max-w-2xl px-5 sm:px-8 text-center space-y-6">
        <span className="inline-flex items-center gap-2 bg-[#f7f7f7] border border-[#e5e7eb] rounded-full px-3.5 py-1.5 font-mono text-xs text-[#121317]/80">
          Temporary Hiccup
        </span>

        <h1 className="text-3xl sm:text-5xl font-[450] text-[#121317] tracking-[-0.73px] leading-tight">
          We had a brief pause loading this page.
        </h1>

        <p className="text-base text-[#121317]/70 leading-relaxed">
          Nothing is broken on your end. You can reload this section right now,
          return to our homepage, or reach Murlidhar Ply &amp; Hardware directly
          on WhatsApp.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => retry()}
            className="inline-flex items-center gap-2 bg-[#121317] text-[#ffffff] rounded-full px-6 h-[47px] text-sm sm:text-base font-[450] hover:bg-[#121317]/90 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Try Again</span>
          </button>

          <Link
            href="/"
            className="inline-flex items-center gap-2 border border-[#e5e7eb] bg-[#ffffff] hover:bg-[#f7f7f7] text-[#121317] rounded-full px-6 h-[47px] text-sm sm:text-base font-[450] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/sitemap"
            className="inline-flex items-center gap-2 border border-[#e5e7eb] bg-[#ffffff] hover:bg-[#f7f7f7] text-[#121317] rounded-full px-6 h-[47px] text-sm sm:text-base font-[450] transition-colors"
          >
            <Compass className="w-4 h-4" />
            <span>Sitemap</span>
          </Link>

          <a
            href={buildGeneralEnquiryUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#e5e7eb] bg-[#ffffff] hover:bg-[#f7f7f7] text-[#121317] rounded-full px-6 h-[47px] text-sm sm:text-base font-[450] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
