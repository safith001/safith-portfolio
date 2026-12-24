import type { Metadata } from 'next';
import { Footer } from '@/components/layout/Footer';
import { ScrollToTop } from '@/components/layout/ScrollToTop';
import { LanguageProvider } from '@/context/LanguageContext';

// The previous design, kept so it can be viewed or restored at any time.
export const metadata: Metadata = {
  title: 'Mohammed Safith | Classic design',
  robots: { index: false, follow: false },
};

export default function ClassicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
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
      <LanguageProvider>
        <div className="flex-1">{children}</div>
        <Footer />
        <ScrollToTop />
      </LanguageProvider>
    </div>
  );
}
