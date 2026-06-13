import type { Metadata, Viewport } from 'next';
import { Inter, Rajdhani } from 'next/font/google';
import './globals.css';

/* ── Fonts ────────────────────────────────────────────────────── */
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const rajdhani = Rajdhani({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-rajdhani',
  display: 'swap',
});

/* ── Metadata ─────────────────────────────────────────────────── */
export const metadata: Metadata = {
  title: 'SNEHITH GUNDA | BMW M Performance Portfolio',
  description:
    'AI/ML Engineer · Full Stack Developer · Researcher — A premium automotive-themed portfolio showcasing projects, research, and skills with cinematic BMW M-Performance design.',
  keywords: [
    'Snehith Gunda',
    'AI/ML Engineer',
    'Full Stack Developer',
    'Portfolio',
    'BMW M Performance',
    'Machine Learning',
    'Deep Learning',
    'React',
    'Next.js',
  ],
  authors: [{ name: 'Snehith Gunda', url: 'https://github.com/2303A52324' }],
  creator: 'Snehith Gunda',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'SNEHITH GUNDA | BMW M Performance Portfolio',
    description:
      'AI/ML Engineer · Full Stack Developer · Researcher — Cinematic BMW M-Performance portfolio.',
    siteName: 'Snehith Gunda Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SNEHITH GUNDA | BMW M Performance Portfolio',
    description:
      'AI/ML Engineer · Full Stack Developer · Researcher — Cinematic BMW M-Performance portfolio.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
};

/* ── Layout ───────────────────────────────────────────────────── */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${rajdhani.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen overflow-x-hidden bg-carbon-black font-body text-white antialiased">
        {children}
      </body>
    </html>
  );
}
