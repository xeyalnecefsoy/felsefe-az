'use client';

import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Route } from 'next';
import { articles } from '@/data/articles';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

export function PopularCarousel() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const popular = [...articles]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 6);

  const scrollBy = (dx: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dx, behavior: 'smooth' });
  };

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-primary-100">Populyar məqalələr</h2>
        <div className="flex items-center gap-2">
          <button
            aria-label="Geri"
            onClick={() => scrollBy(-320)}
            className="p-2 rounded-md border border-primary-800/60 hover:border-primary-600 text-primary-200 hover:text-primary-100"
          >
            <FiChevronLeft size={18} />
          </button>
          <button
            aria-label="İrəli"
            onClick={() => scrollBy(320)}
            className="p-2 rounded-md border border-primary-800/60 hover:border-primary-600 text-primary-200 hover:text-primary-100"
          >
            <FiChevronRight size={18} />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-thin scrollbar-thumb-primary-800/60"
      >
        {popular.map((a) => (
          <Link
            key={a.slug}
            href={`/${'meqaleler'}/${a.slug}` as Route}
            className="min-w-[280px] max-w-[280px] md:min-w-[320px] md:max-w-[320px] card overflow-hidden snap-start"
          >
            <div className="relative aspect-[16/10]">
              <Image
                src={a.thumbnail}
                alt={a.title}
                fill
                sizes="(max-width: 768px) 280px, 320px"
                className="object-cover"
                priority
              />
            </div>
            <div className="p-4">
              <div className="text-sm text-[var(--muted)]">{a.date}</div>
              <div className="mt-1 font-medium text-primary-100 line-clamp-2">{a.title}</div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
