import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import SmoothScrolling from './components/SmoothScrolling';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: 'Gure Bakes - Artsinal Bakery',
  description: 'Goodness and satisfaction in each bite. Affordable luxury bakery with emotional warmth.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body suppressHydrationWarning className="font-sans antialiased overflow-x-hidden">
        <SmoothScrolling>
          {children}
        </SmoothScrolling>
      </body>
    </html>
  );
}
