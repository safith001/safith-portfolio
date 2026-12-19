import type { Metadata } from 'next';
import './globals.css';
import { Footer } from '@/components/layout/Footer';
import { ScrollToTop } from '@/components/layout/ScrollToTop';
import { LanguageProvider } from '@/context/LanguageContext';

const SITE_URL = 'https://www.safith.website';
const SITE_TITLE = 'Mohammed Safith | QA Engineer | B.IT Graduate';
const SITE_DESCRIPTION =
  'Portfolio of Mohammed Sarook Mohammed Safith: B.IT Graduate with a QA (primary) + Development focus and a Guildford FAT/SAT internship, based in Sri Lanka.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'Mohammed Safith',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Mohammed Safith: QA Engineer | B.IT Graduate. QA (primary) + Development',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="midnight" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var legacy = localStorage.getItem('safith_portfolio_theme');
                  if (legacy) {
                    localStorage.removeItem('safith_portfolio_theme');
                  }
                  var saved = localStorage.getItem('safith_portfolio_theme_v2');
                  if (saved && ['midnight', 'glassmorphism', 'minimal', 'warm', 'terminal'].indexOf(saved) !== -1) {
                    document.documentElement.setAttribute('data-theme', saved);
                  } else {
                    document.documentElement.setAttribute('data-theme', 'midnight');
                  }
                } catch(e) {
                  document.documentElement.setAttribute('data-theme', 'midnight');
                }
              })();
            `,
          }}
        />
      </head>
      <body className="flex flex-col min-h-screen">
        <LanguageProvider>
          {/* Main page content (Header + sections rendered here) */}
          <main className="flex-1">{children}</main>

          {/* Semantic site footer */}
          <Footer />

          {/* Floating scroll-to-top button: client-side only */}
          <ScrollToTop />
        </LanguageProvider>
      </body>
    </html>
  );
}
