import type { Metadata } from 'next';
import { Fraunces, Manrope } from 'next/font/google';
import './globals.css';
import Header from './components/Header';
import Footer from './components/Footer';
import ContextMenuGuard from './components/ContextMenuGuard';
import { site } from '@/lib/company';

const display = Fraunces({ subsets: ['latin'], variable: '--font-display', axes: ['opsz'] });
const body = Manrope({ subsets: ['latin'], variable: '--font-body' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  openGraph: { siteName: 'Reach Global Impex Inc.', type: 'website', images: ['/photos/sorting.png'] },
  title: { default: 'Reach Global Impex Inc. | Coconut Shell Charcoal & Copra from the Philippines', template: '%s | Reach Global Impex Inc.' },
  description:
    'Reach Global Impex Inc. exports Philippine-origin Coconut Shell Charcoal and copra — graded to specification, inspected, and shipped to buyers worldwide.',
  icons: { icon: '/favicon.png', apple: '/favicon.png' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <ContextMenuGuard />
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
