import Link from 'next/link';
import type { Route } from 'next';
import { articles } from '@/data/articles';
import { ArticleCard } from '@/components/ArticleCard';
import { PopularCarousel } from '@/components/PopularCarousel';

export const metadata = {
  title: 'Məqalələr',
  description: 'Bütün fəlsəfi esselərin siyahısı',
};

export default async function ArticlesIndexPage({ searchParams }: { searchParams: Promise<{ tag?: string }> }) {
  const sp = await searchParams;
  const tag = sp?.tag?.toLowerCase();
  const allTags = Array.from(new Set(articles.flatMap((a) => a.tags)));
  const filtered = tag
    ? articles.filter((a) => a.tags.some((t) => t.toLowerCase() === tag))
    : articles;

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold tracking-tight text-primary-100">Məqalələr</h1>
      </div>

      <PopularCarousel />

      <div className="flex flex-wrap gap-2">
        <Link href={{ pathname: '/meqaleler' }} className={`text-xs px-2 py-1 rounded-md border ${!tag ? 'border-primary-600 text-primary-100' : 'border-primary-800/60 text-primary-200'}`}>Hamısı</Link>
        {allTags.map((t) => (
          <Link
            key={t}
            href={{ pathname: '/meqaleler', query: { tag: t } }}
            className={`text-xs px-2 py-1 rounded-md border ${t.toLowerCase() === tag ? 'border-primary-600 text-primary-100' : 'border-primary-800/60 text-primary-200'}`}
          >
            {t}
          </Link>
        ))}
      </div>

      <div className="grid gap-4">
        {filtered.map((a) => (
          <ArticleCard key={a.slug} article={a} />
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-primary-200/80">Heç nə tapılmadı.</p>
        )}
      </div>
    </section>
  );
}
