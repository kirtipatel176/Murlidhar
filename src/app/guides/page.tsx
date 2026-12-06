import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, MessageCircle } from "lucide-react";
import { GUIDE_ARTICLES } from "@/data/articles";
import { createPageMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildCollectionPageJsonLd } from "@/lib/structured-data";
import { buildGeneralEnquiryUrl } from "@/lib/whatsapp";

export const metadata = createPageMetadata({
  title: "Plywood, Laminates & Hardware Guides",
  description:
    "Practical material selection guides for homeowners, carpenters, and contractors in Kapadvanj covering plywood grades, laminates, HDHMR, hinges, and furniture care.",
  path: "/guides",
  keywords: [
    "Plywood buying guide Kapadvanj",
    "Commercial vs waterproof plywood",
    "MDF vs HDHMR",
    "Cabinet hinges guide",
  ],
});

export default function GuidesPage() {
  return (
    <div className="pt-20 pb-16 sm:pt-24 lg:pt-32 lg:pb-24 bg-[#ffffff]">
      <JsonLd
        data={buildCollectionPageJsonLd(
          "Plywood, Laminates & Hardware Selection Guides",
          "Practical material selection guides for homeowners, carpenters, and contractors in Kapadvanj covering plywood grades, laminates, HDHMR, hinges, and furniture care.",
          "/guides",
          GUIDE_ARTICLES.map((a) => ({ name: a.title, path: `/guides/${a.slug}` }))
        )}
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 space-y-12">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Material Guides", href: "/guides" },
          ]}
        />

        <div className="max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-1.5 bg-[#f7f7f7] rounded-full px-3 py-1 text-xs font-medium text-[#121317]">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Homeowner &amp; Carpenter Guides</span>
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] lg:leading-[60px] font-[450] text-[#121317] tracking-[-0.73px]">
            Plywood, Laminates &amp; Hardware Selection Guides
          </h1>
          <p className="text-[17.5px] leading-[25.38px] text-[#121317]/70">
            Practical, easy-to-read guides written for homeowners, carpenters,
            and interior projects in Kapadvanj, Kathlal, Mahudha, Thasra,
            Nadiad, and Dakor.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GUIDE_ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="group bg-[#ffffff] border border-[#e5e7eb] rounded-lg overflow-hidden flex flex-col justify-between hover:border-[#b7bfd9] transition-colors"
            >
              <div>
                <Link
                  href={`/guides/${article.slug}`}
                  className="block relative aspect-[16/10] w-full overflow-hidden bg-[#f7f7f7]"
                >
                  <Image
                    src={article.coverImage}
                    alt={article.coverImageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#121317]/60">
                    <span className="bg-[#f7f7f7] rounded-full px-2.5 py-0.5 font-medium text-[#121317]">
                      {article.category}
                    </span>
                    <span>{article.readingTime}</span>
                  </div>
                  <h2 className="text-xl font-[450] leading-snug text-[#121317]">
                    <Link
                      href={`/guides/${article.slug}`}
                      className="hover:underline underline-offset-4"
                    >
                      {article.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-[#121317]/70 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <Link
                  href={`/guides/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#121317] hover:opacity-70 transition-opacity"
                >
                  <span>Read guide</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="bg-[#f7f7f7] border border-[#e5e7eb] rounded-lg p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-[450] text-[#121317]">
              Need help choosing materials for your project?
            </h2>
            <p className="mt-2 text-sm text-[#121317]/70">
              Message Murlidhar Ply &amp; Hardware on WhatsApp or visit our
              Gayatri Society showroom in Kapadvanj.
            </p>
          </div>
          <a
            href={buildGeneralEnquiryUrl("Material Selection Guidance")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#121317] text-[#ffffff] rounded-full px-6 h-[47px] text-base font-[450] hover:bg-[#121317]/90 transition-colors shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
