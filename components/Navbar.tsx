import Link from 'next/link';
import type { Route } from 'next';
import { FiSearch } from 'react-icons/fi';

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-primary-800/40 backdrop-blur supports-[backdrop-filter]:bg-primary-900/40">
      <div className="container-safe h-16 flex items-center justify-between gap-4">
        <Link href={'/' as Route} className="font-semibold tracking-tight text-lg">
          <span className="text-primary-300">φ</span> Fəlsəfə
        </Link>
        <nav className="flex items-center gap-6 text-sm text-[var(--muted)]">
          <Link href={'/' as Route} className="hover:text-primary-200 transition-colors">Ana səhifə</Link>
          <Link href={'/meqaleler' as Route} className="hover:text-primary-200 transition-colors">Məqalələr</Link>
          <Link href={'/haqqinda' as Route} className="hover:text-primary-200 transition-colors">Haqqında</Link>
          <form action="/axtaris" method="GET" className="hidden sm:flex items-center gap-2">
            <input
              type="search"
              name="q"
              placeholder="Axtarış..."
              className="bg-transparent border border-primary-800/60 focus:border-primary-600 rounded-md px-3 py-1.5 text-sm text-primary-100 placeholder:text-primary-200/60 outline-none"
            />
            <button aria-label="Axtar" className="p-1.5 rounded-md border border-primary-800/60 hover:border-primary-600 text-primary-200 hover:text-primary-100">
              <FiSearch size={16} />
            </button>
          </form>
        </nav>
      </div>
    </header>
  );
}
