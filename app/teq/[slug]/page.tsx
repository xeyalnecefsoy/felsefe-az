import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { articles } from "@/data/articles";
import { ArticleCard } from "@/components/ArticleCard";

export async function generateStaticParams() {
  const tags = Array.from(new Set(articles.flatMap((a) => a.tags)));
  return tags.map((t) => ({ slug: t }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tag = slug;
  const title = `Teq: ${tag} – Fəlsəfə`;
  const url = `http://localhost:3000/teq/${encodeURIComponent(tag)}`;

  return {
    title,
    description: `${tag} teqi üzrə məqalələr`,
    alternates: { canonical: `/teq/${tag}` },
    openGraph: { title, url },
  };
}

export default async function TagPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tag = slug.toLowerCase();
  const filtered = articles.filter((a) =>
    a.tags.some((t) => t.toLowerCase() === tag)
  );

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold tracking-tight text-primary-100">
          Teq: {slug}
        </h1>
        <Link
          href={"/meqaleler" as Route}
          className="text-sm text-primary-200 hover:text-primary-100"
        >
          ← Məqalələr
        </Link>
      </div>
      <div className="grid gap-4">
        {filtered.map((a) => (
          <ArticleCard key={a.slug} article={a} />
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-primary-200/80">
            Bu teq üçün məqalə tapılmadı.
          </p>
        )}
      </div>
    </section>
  );
}
