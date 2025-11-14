import { articles } from '@/data/articles';
import { ArticleCard } from '@/components/ArticleCard';
import { Hero } from '@/components/Hero';

export default function HomePage() {
  return (
    <div className="space-y-10">
      <Hero />
      <section className="grid gap-4">
        {articles.map((a) => (
          <ArticleCard key={a.slug} article={a} />
        ))}
      </section>
    </div>
  );
}
