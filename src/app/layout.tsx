import type { Metadata } from 'next';
import { Inter, Bungee } from 'next/font/google';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SparkleField } from '@/components/layout/SparkleField';
import { GlassFilters } from '@/components/layout/GlassFilters';
import { Analytics } from '@vercel/analytics/next';
import { siteName, siteUrl } from '@/lib/seo';
import { introScript } from '@/lib/intro';
import '@/styles/global.css';
import '@/styles/typography.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const bungee = Bungee({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-heading',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  verification: { google: '<meta name="google-site-verification" content="GM8qz3hDM-6Cg151r1BceLrCmK0bCYu4FE0So98VO-g" />' },
  title: {
    default: `${siteName} | Full-Stack & UX Engineer`,
    template: `%s | ${siteName}`,
  },
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${bungee.variable}`}>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <GlassFilters />
        <ThemeProvider>
          <div className="site-wrapper">
            <SparkleField />
            <Header />
            <main>{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}