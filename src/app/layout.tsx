import type { Metadata, Viewport } from 'next';
import { Archivo, Inter, JetBrains_Mono } from 'next/font/google';

import { site } from '@/data/site';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Preloader } from '@/components/layout/Preloader';
import { AmbientField } from '@/components/layout/AmbientField';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { CustomCursor } from '@/components/layout/CustomCursor';
import { SmoothScroll } from '@/components/layout/SmoothScroll';
import { ToastHost } from '@/components/ui/Toast';

import './globals.css';

const display = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  display: 'swap',
  variable: '--font-display',
});

const body = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-mono',
});

const title = `${site.name} — ${site.role}`;
const description =
  `${site.name} builds modern, scalable web applications across the MERN stack. ` +
  site.statement;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s — ${site.name}` },
  description,
  applicationName: site.wordmark,
  authors: [{ name: site.name }],
  creator: site.name,
  keywords: [
    'MERN Stack Developer', 'MERN', 'React', 'Next.js', 'Node.js',
    'TypeScript', 'PostgreSQL', 'MongoDB', 'portfolio',
  ],
  openGraph: {
    type: 'website',
    url: site.url,
    siteName: site.wordmark,
    title,
    description: site.statement,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: site.statement,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  alternates: { canonical: '/' },
};

export const viewport: Viewport = {
  themeColor: '#08090D',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <a
          href="#main"
          className="fixed left-3 top-3 z-[400] -translate-y-[200%] rounded-lg bg-accent
                     px-4 py-2.5 font-mono text-[0.7rem] uppercase tracking-[0.12em]
                     text-[#0A0C07] transition-transform duration-300 ease-smooth
                     focus:translate-y-0"
        >
          Skip to content
        </a>

        <Preloader />
        <AmbientField />
        <ScrollProgress />
        <CustomCursor />
        <SmoothScroll />

        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <ToastHost />
      </body>
    </html>
  );
}
