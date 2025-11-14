import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { articles, getArticle } from "@/data/articles";

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) return {};

  const title = `${article.title} – Fəlsəfə`;
  const desc = article.excerpt;
  const url = `http://localhost:3000/meqaleler/${article.slug}`;

  return {
    title,
    description: desc,
    alternates: { canonical: `/meqaleler/${article.slug}` },
    openGraph: {
      title,
      description: desc,
      type: "article",
      url,
      images: article.thumbnail
        ? [
            {
              url: article.thumbnail,
              width: 1200,
              height: 630,
              alt: article.title,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: desc,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) return notFound();

  return (
    <article className="prose prose-invert max-w-none prose-headings:text-primary-100 prose-p:text-primary-100/90">
      <Link
        href="/meqaleler"
        className="text-sm text-primary-200 hover:text-primary-100"
      >
        ← Geri
      </Link>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">
        {article.title}
      </h1>
      <time className="text-xs text-[var(--muted)]">{article.date}</time>
      <div className="mt-6 space-y-5">
        {article.content.split("\n\n").map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
      {article.tags?.length ? (
        <div className="mt-6 flex gap-2">
          {article.tags.map((t) => (
            <span
              key={t}
              className="text-xs px-2 py-0.5 rounded-full border border-primary-800/60 text-primary-200"
            >
              {t}
            </span>
          ))}
        </div>
      ) : null}
    </article>
  );
}
