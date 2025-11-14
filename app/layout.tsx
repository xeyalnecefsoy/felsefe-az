import './globals.css';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Fəlsəfə Məqalələri',
  description: 'Fəlsəfə, məna və düşüncə haqqında qısa, düşündürücü esselər.',
  metadataBase: new URL('http://localhost:3000'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Fəlsəfə Məqalələri',
    description: 'Fəlsəfə, məna və düşüncə haqqında qısa, düşündürücü esselər.',
    type: 'website',
    locale: 'az_AZ',
    url: 'http://localhost:3000',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1600&auto=format&fit=crop',
        width: 1200,
        height: 630,
        alt: 'Fəlsəfə məqalələri banneri',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fəlsəfə Məqalələri',
    description: 'Fəlsəfə, məna və düşüncə haqqında qısa, düşündürücü esselər.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="az">
      <body className="min-h-dvh bg-[var(--bg)] text-[var(--text)] antialiased">
        <Navbar />
        <main className="container-safe py-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
