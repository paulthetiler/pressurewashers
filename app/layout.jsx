import './globals.css';
import { Inter } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StickyCallButton from '@/components/StickyCallButton';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const metadata = {
  metadataBase: new URL('https://rapidpressurewasherrepairs.co.uk'),
  title: {
    default: 'Pressure Washer Repairs Liverpool | Rapid Pressure Washer Repairs',
    template: '%s | Rapid Pressure Washer Repairs Liverpool',
  },
  description: 'Fast, reliable pressure washer repairs and servicing in Liverpool and across Merseyside. Domestic and commercial machines repaired by a local specialist.',
  openGraph: {
    title: 'Pressure Washer Repairs Liverpool',
    description: 'Local pressure washer repair specialist covering Liverpool and Merseyside.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB">
      <body className={inter.className}>
        <Header />
        {children}
        <Footer />
        <StickyCallButton />
      </body>
    </html>
  );
}
