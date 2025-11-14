import Image from 'next/image';
import Link from 'next/link';
import type { Route } from 'next';

export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-xl border border-primary-800/40">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1600&auto=format&fit=crop"
          alt="Kitablar və düşüncə"
          fill
          priority
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-black/30 to-transparent" />
      </div>
      <div className="relative p-8 md:p-12">
        <div className="max-w-2xl">
          <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-primary-100">
            Fəlsəfə haqqında qısa və düşündürücü mətnlər
          </h1>
          <p className="mt-3 md:mt-4 text-primary-100/85 md:text-lg">
            Məna, azadlıq və diqqət haqqında esselər. Oxu, düşün, paylaş.
          </p>
          <div className="mt-6 flex gap-3">
            <Link
              href={'/meqaleler' as Route}
              className="inline-flex items-center rounded-md bg-primary-500 hover:bg-primary-400 text-black px-4 py-2 text-sm font-medium transition-colors"
            >
              Məqalələrə keç
            </Link>
            <Link
              href={'/haqqinda' as Route}
              className="inline-flex items-center rounded-md border border-primary-700/70 hover:border-primary-600 text-primary-100 px-4 py-2 text-sm font-medium transition-colors"
            >
              Haqqında
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
