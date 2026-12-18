import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { fetchContent } from "@/lib/server/content";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import sanitizeHtml from "sanitize-html";

interface InfoPageLayoutProps {
  title: string;
  contentKey: string;
  defaultContent: string;
  lastUpdated?: string;
  afterContent?: React.ReactNode;
}

export async function InfoPageLayout({
  title,
  contentKey,
  defaultContent,
  lastUpdated,
  afterContent,
}: InfoPageLayoutProps) {
  const content = await fetchContent();

  const pageContent =
    content?.legal?.[contentKey]?.body ||
    content?.pages?.[contentKey]?.body ||
    defaultContent;

  const pageTitle =
    content?.legal?.[contentKey]?.title ||
    content?.pages?.[contentKey]?.title ||
    title;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: pageTitle },
    ],
  };
  const safePageContent = sanitizeHtml(pageContent, {
    allowedTags: ["a", "blockquote", "br", "code", "em", "h2", "h3", "h4", "li", "ol", "p", "pre", "strong", "ul"],
    allowedAttributes: { a: ["href", "rel", "target"] },
    allowedSchemes: ["http", "https", "mailto", "tel"],
  });

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 lg:pt-32 lg:pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </Link>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 lg:p-12 shadow-xs reveal-up">
        <header className="pb-8 mb-8 border-b border-slate-200">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {pageTitle}
          </h1>
          {lastUpdated && (
            <p className="mt-2 text-sm text-slate-500">Last updated: {lastUpdated}</p>
          )}
        </header>

        <div
          className="prose prose-slate max-w-none
            prose-headings:text-slate-900 prose-headings:font-bold
            prose-h2:text-xl sm:prose-h2:text-2xl prose-h2:mt-9 prose-h2:mb-3
            prose-h3:text-lg prose-h3:mt-7 prose-h3:mb-2
            prose-p:text-slate-600 prose-p:leading-relaxed
            prose-li:text-slate-600
            prose-a:text-blue-700 prose-a:no-underline hover:prose-a:underline
            prose-strong:text-slate-900"
          dangerouslySetInnerHTML={{ __html: safePageContent }}
        />

        {afterContent && <div className="mt-10 pt-10 border-t border-slate-200">{afterContent}</div>}

        <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            Have questions? We&apos;re here to help.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact">
              <Button variant="outline" size="md">Contact Us</Button>
            </Link>
            <Link href="/">
              <Button variant="primary" size="md">Back to Home</Button>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}