import Link from 'next/link';
import Image from 'next/image';
import type { Article } from '@/data/articles';
import type { Route } from 'next';

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="card hover:bg-primary-900/60 transition-colors overflow-hidden">
      <div className="grid grid-cols-[120px_1fr] md:grid-cols-[200px_1fr] gap-4">
        <Link href={`/${'meqaleler'}/${article.slug}` as Route} className="relative block aspect-[4/3] md:aspect-[16/10]">
          <Image
            src={article.thumbnail}
            alt={article.title}
            fill
            sizes="(max-width: 768px) 120px, 200px"
            className="object-cover"
          />
        </Link>
        <div className="p-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg md:text-xl font-semibold tracking-tight text-primary-100">
              <Link href={`/${'meqaleler'}/${article.slug}` as Route}>{article.title}</Link>
            </h2>
            <time className="shrink-0 text-xs text-[var(--muted)]">{article.date}</time>
          </div>
          <p className="mt-2 text-sm text-primary-100/80 line-clamp-3">{article.excerpt}</p>
          {article.tags?.length ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {article.tags.map((t: string) => (
                <Link key={t} href={`/${'teq'}/${t}` as Route} className="text-xs px-2 py-0.5 rounded-full border border-primary-800/60 text-primary-200 hover:text-primary-100 hover:border-primary-600">
                  {t}
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
