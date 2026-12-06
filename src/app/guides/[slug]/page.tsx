import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, MessageCircle, Phone } from "lucide-react";
import { GUIDE_ARTICLES } from "@/data/articles";
import { createPageMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildArticleJsonLd } from "@/lib/structured-data";
import { BUSINESS_INFO, buildGeneralEnquiryUrl } from "@/lib/whatsapp";

export function generateStaticParams() {
  return GUIDE_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = GUIDE_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return { title: "Guide Not Found" };
  }

  return createPageMetadata({
    title: article.metaTitle,
    description: article.metaDescription,
    path: `/guides/${article.slug}`,
    keywords: article.keywords,
    image: article.coverImage,
    imageAlt: article.coverImageAlt,
    type: "article",
  });
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = GUIDE_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const otherArticles = GUIDE_ARTICLES.filter(
    (a) => a.slug !== article.slug
  ).slice(0, 3);

  return (
    <div className="pt-20 pb-16 sm:pt-24 lg:pt-32 lg:pb-24 bg-[#ffffff]">
      <JsonLd data={buildArticleJsonLd(article)} />

      <article className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-12 space-y-10">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Material Guides", href: "/guides" },
            { label: article.title, href: `/guides/${article.slug}` },
          ]}
        />

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#121317]/65">
            <span className="bg-[#f7f7f7] rounded-full px-3 py-1 font-medium text-[#121317]">
              {article.category}
            </span>
            <span>{article.readingTime}</span>
            <span>·</span>
            <span>By Murlidhar Ply &amp; Hardware Desk</span>
            <span>·</span>
            <span>Updated {article.updatedAt}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-[46px] lg:leading-[52px] font-[450] text-[#121317] tracking-[-0.6px]">
            {article.title}
          </h1>
          <p className="text-lg text-[#121317]/75 leading-relaxed">
            {article.excerpt}
          </p>
        </header>

        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-[#e5e7eb] bg-[#f7f7f7]">
          <Image
            src={article.coverImage}
            alt={article.coverImageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        <div className="space-y-8">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-2xl font-[450] text-[#121317]">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-base text-[#121317]/80 leading-relaxed"
                >
                  {p}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2 pt-1 pl-1">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-base text-[#121317]/80 leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#121317] mt-2.5 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
              {section.table && (
                <div className="overflow-x-auto rounded-lg border border-[#e5e7eb] mt-3">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead className="bg-[#f7f7f7] border-b border-[#e5e7eb]">
                      <tr>
                        {section.table.headers.map((header) => (
                          <th
                            key={header}
                            className="px-4 py-3 font-[500] text-[#121317] whitespace-nowrap"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e5e7eb] bg-[#ffffff]">
                      {section.table.rows.map((row, rowIdx) => (
                        <tr key={rowIdx}>
                          {row.map((cell, cellIdx) => (
                            <td
                              key={cellIdx}
                              className={
                                cellIdx === 0
                                  ? "px-4 py-3 font-[500] text-[#121317] align-top"
                                  : "px-4 py-3 text-[#121317]/75 align-top leading-relaxed"
                              }
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Local Kapadvanj Tip */}
        <aside className="bg-[#f7f7f7] border border-[#e5e7eb] rounded-lg p-6 sm:p-8 space-y-4">
          <p className="text-xs font-medium uppercase tracking-wider text-[#121317]/60">
            Local Showroom Tip · Kapadvanj
          </p>
          <p className="text-base text-[#121317]/85 leading-relaxed">
            {article.localTip}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href={article.relatedCategoryHref}
              className="inline-flex items-center gap-2 bg-[#121317] text-[#ffffff] rounded-full px-5 h-[42px] text-sm font-[450] hover:bg-[#121317]/90 transition-colors"
            >
              <span>{article.relatedCategoryLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={buildGeneralEnquiryUrl(article.title)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#e5e7eb] bg-[#ffffff] hover:bg-[#f7f7f7] text-[#121317] rounded-full px-5 h-[42px] text-sm font-[450] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Enquiry</span>
            </a>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 border border-[#e5e7eb] bg-[#ffffff] hover:bg-[#f7f7f7] text-[#121317] rounded-full px-5 h-[42px] text-sm font-[450] transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </aside>

        {/* More Guides */}
        <section className="pt-10 border-t border-[#e5e7eb] space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-[450] text-[#121317]">
              More Material Guides
            </h2>
            <Link
              href="/guides"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#121317] hover:opacity-70"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Guides</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {otherArticles.map((other) => (
              <Link
                key={other.slug}
                href={`/guides/${other.slug}`}
                className="bg-[#ffffff] border border-[#e5e7eb] hover:border-[#b7bfd9] rounded-lg p-5 space-y-2 transition-colors"
              >
                <span className="text-xs text-[#121317]/60">{other.category}</span>
                <h3 className="text-base font-medium text-[#121317] leading-snug">
                  {other.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
