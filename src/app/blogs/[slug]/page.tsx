import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import SafeImage from "@/components/SafeImage";
import { BLOG_ARTICLES } from "@/data/workspaceData";

export function generateStaticParams() {
  return BLOG_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };
  return { title: article.title, description: article.excerpt };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(
    0,
    2
  );

  return (
    <main className="min-h-screen bg-[#F5F1E8] pt-32 text-[#171717] sm:pt-36">
      <article className="mx-auto w-full max-w-[920px] px-5 pb-20 sm:px-8">
        <Breadcrumbs
          items={[
            { label: "Blogs", href: "/blogs" },
            { label: article.title },
          ]}
        />

        <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B99A5B]">
          <span>{article.category}</span>
          <span className="text-[#171717]/30">•</span>
          <span className="text-[#171717]/60">{article.readTime}</span>
          <span className="text-[#171717]/30">•</span>
          <span className="text-[#171717]/60">{article.publishedLabel}</span>
        </div>

        <h1 className="mt-4 text-[2rem] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[2.8rem]">
          {article.title}
        </h1>

        <p className="mt-4 text-[17px] leading-[1.65] text-[#171717]/75">
          {article.excerpt}
        </p>

        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-[#171717]/10">
          <SafeImage
            src={article.image}
            alt={article.title}
            fill
            priority
            sizes="(max-width: 920px) 100vw, 920px"
            className="object-cover"
          />
        </div>

        <div className="mt-10 space-y-6 text-[16px] leading-[1.85] text-[#171717]/85">
          {article.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div className="mt-12 border-t border-[#171717]/10 pt-8">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 rounded-full border border-[#171717]/15 bg-[#FAF8F3] px-5 py-2.5 text-[13px] font-semibold text-[#171717] hover:border-[#B99A5B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Articles</span>
          </Link>
        </div>

        {related.length > 0 && (
          <section className="mt-16 border-t border-[#171717]/10 pt-12">
            <h2 className="text-[1.4rem] font-semibold text-[#171717]">
              Related Articles
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blogs/${item.slug}`}
                  className="group rounded-3xl border border-[#171717]/10 bg-[#FAF8F3] p-6 transition-colors hover:border-[#B99A5B]"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B99A5B]">
                    {item.category}
                  </span>
                  <h3 className="mt-2 text-[1.1rem] font-semibold text-[#171717]">
                    {item.title}
                  </h3>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#171717]/80 group-hover:text-[#171717]">
                    <span>Read</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </main>
  );
}
