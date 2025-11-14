import type { Metadata } from 'next';
import Link from 'next/link';
import type { Route } from 'next';
import { articles } from '@/data/articles';

export const metadata: Metadata = {
  title: 'Axtarış',
  description: 'Saytda axtarış',
};

function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function matches(query: string, text: string) {
  return normalize(text).includes(normalize(query));
}

function highlight(text: string, query: string) {
  const q = query.trim();
  if (!q) return text;
  try {
    const normText = text; // display original text
    const pattern = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    const parts = normText.split(pattern);
    const matchesArr = normText.match(pattern);
    if (!matchesArr) return text;
    const out: (string | JSX.Element)[] = [];
    parts.forEach((part, i) => {
      out.push(part);
      if (i < parts.length - 1) {
        out.push(
          <mark key={i} className="bg-primary-500/30 text-primary-100 rounded px-0.5">
            {matchesArr[i]}
          </mark>
        );
      }
    });
    return out;
  } catch {
    return text;
  }
}

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const sp = await searchParams;
  const q = (sp.q || '').trim();

  const pageDocs = [
    {
      slug: '/',
      title: 'Ana səhifə',
      content: 'Fəlsəfə haqqında qısa və düşündürücü mətnlər. Məna, azadlıq və diqqət haqqında esselər.',
    },
    {
      slug: '/haqqinda',
      title: 'Haqqında',
      content: 'Layihə fəlsəfə, məna və gündəlik praktikaya dair qısa esselər təqdim edir.',
    },
  ];

  const articleResults = q
    ? articles.filter(
        (a) =>
          matches(q, a.title) ||
          matches(q, a.excerpt) ||
          matches(q, a.content) ||
          a.tags.some((t) => matches(q, t))
      )
    : [];

  const pageResults = q ? pageDocs.filter((p) => matches(q, p.title) || matches(q, p.content)) : [];

  const hasResults = articleResults.length + pageResults.length > 0;

  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight text-primary-100">Axtarış</h1>

      <form action="/axtaris" method="GET" className="flex items-center gap-2">
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Axtarış..."
          className="bg-transparent border border-primary-800/60 focus:border-primary-600 rounded-md px-3 py-2 text-sm text-primary-100 placeholder:text-primary-200/60 outline-none w-full max-w-lg"
        />
        <button className="px-3 py-2 text-sm rounded-md border border-primary-800/60 hover:border-primary-600 text-primary-200 hover:text-primary-100">
          Axtar
        </button>
      </form>

      {!q && <p className="text-sm text-primary-200/80">Axtarış sorğusunu daxil edin.</p>}

      {q && (
        <div className="space-y-8">
          <div>
            <h2 className="text-lg font-semibold text-primary-100">Səhifələr</h2>
            <div className="mt-3 grid gap-2">
              {pageResults.map((p) => (
                <Link key={p.slug} href={p.slug as Route} className="card p-4 hover:bg-primary-900/60 transition-colors">
                  <div className="font-medium text-primary-100">{highlight(p.title, q)}</div>
                  <div className="text-sm text-primary-200/80 line-clamp-2">{highlight(p.content, q)}</div>
                </Link>
              ))}
              {pageResults.length === 0 && <p className="text-sm text-primary-200/80">Uyğun səhifə tapılmadı.</p>}
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-primary-100">Məqalələr</h2>
            <div className="mt-3 grid gap-4">
              {articleResults.map((a) => (
                <div key={a.slug} className="card p-4">
                  <div className="flex items-center justify-between gap-4">
                    <Link href={`/${'meqaleler'}/${a.slug}` as Route} className="font-medium text-primary-100">
                      {highlight(a.title, q)}
                    </Link>
                    <time className="text-xs text-[var(--muted)]">{a.date}</time>
                  </div>
                  <div className="text-sm text-primary-200/80 mt-1 line-clamp-2">{highlight(a.excerpt, q)}</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {a.tags.map((t) => (
                      <Link key={t} href={`/${'meqaleler'}?tag=${encodeURIComponent(t)}` as Route} className="text-xs px-2 py-0.5 rounded-full border border-primary-800/60 text-primary-200">
                        {t}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
              {articleResults.length === 0 && <p className="text-sm text-primary-200/80">Uyğun məqalə tapılmadı.</p>}
            </div>
          </div>

          {!hasResults && <p className="text-sm text-primary-200/80">Heç nə tapılmadı.</p>}
        </div>
      )}
    </section>
  );
}
