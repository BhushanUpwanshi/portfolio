import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, IBM_Plex_Sans, Source_Serif_4 } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SITE } from '@/lib/content';
import './globals.css';

const sans = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-sans', display: 'swap' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-mono', display: 'swap' });
const serif = Source_Serif_4({ subsets: ['latin'], weight: ['600', '700'], variable: '--font-serif', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: 'Bhushan Upwanshi | SDET',
  description:
    'Bhushan Upwanshi, SDET at Bajaj Finserv Health. Builds test frameworks and AI agents for QA: an agentic kit that writes test cases from work items, a RAG portal used by about 80% of the QA team, and a Playwright migration that cut regression from 2 hours to 40 minutes.',
  alternates: { canonical: '/' },
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: 'Bhushan Upwanshi | SDET',
    description:
      'Agentic QA tools, RAG and LLM evaluation, plus test frameworks in Playwright, Selenium, REST Assured and Kafka. Two engineering awards, one published npm package.',
    type: 'website',
    url: '/',
    images: ['/assets/bhushan.webp'],
  },
};

export const viewport: Viewport = { themeColor: '#fbfaf8' };

// Runs before first paint: restores the saved theme and enables the reveal animations,
// so there's no flash of the wrong theme and no-JS visitors still see everything.
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('theme');if(t)d.dataset.theme=t;}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" className={`${sans.variable} ${mono.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
