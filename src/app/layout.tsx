import type { Metadata } from 'next';
import './globals.css';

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
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
