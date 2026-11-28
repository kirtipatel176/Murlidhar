import React from "react";
import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { buildGeneralEnquiryUrl } from "@/lib/whatsapp";

export default function NotFound() {
  return (
    <div className="pt-32 pb-24 bg-[#ffffff] min-h-[75vh] flex items-center">
      <div className="mx-auto max-w-2xl px-5 sm:px-8 text-center space-y-6">
        <span className="inline-block bg-[#f7f7f7] rounded-full px-3 py-1 font-mono text-xs text-[#121317]">
          404 · Page Not Found
        </span>
        <h1 className="text-4xl sm:text-5xl font-[450] text-[#121317] tracking-[-0.73px]">
          We could not find that page
        </h1>
        <p className="text-base text-[#121317]/70 leading-relaxed">
          The page you are looking for may have moved. Browse our plywood,
          laminates, and hardware catalogue or contact Murlidhar Ply &amp;
          Hardware in Kapadvanj directly.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#121317] text-[#ffffff] rounded-full px-6 h-[47px] text-base font-[450] hover:bg-[#121317]/90 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center border border-[#e5e7eb] bg-[#ffffff] hover:bg-[#f7f7f7] text-[#121317] rounded-full px-6 h-[47px] text-base font-[450] transition-colors"
          >
            Browse Products
          </Link>
          <a
            href={buildGeneralEnquiryUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#e5e7eb] bg-[#ffffff] hover:bg-[#f7f7f7] text-[#121317] rounded-full px-6 h-[47px] text-base font-[450] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
