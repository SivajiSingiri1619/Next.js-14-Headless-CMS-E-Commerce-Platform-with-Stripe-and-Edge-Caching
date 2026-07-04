import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Providers from '@/components/Providers';

export const metadata: Metadata = {
  title: {
    default: 'NovaMart — Premium E-Commerce Platform',
    template: '%s | NovaMart',
  },
  description:
    'Discover extraordinary products crafted for the discerning buyer. From cutting-edge electronics to artisan home goods — experience shopping redefined.',
  keywords: ['e-commerce', 'premium products', 'electronics', 'fashion', 'home goods'],
  authors: [{ name: 'NovaMart' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'NovaMart',
    title: 'NovaMart — Premium E-Commerce Platform',
    description: 'Discover extraordinary products crafted for the discerning buyer.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NovaMart — Premium E-Commerce Platform',
    description: 'Discover extraordinary products crafted for the discerning buyer.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen flex flex-col">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
