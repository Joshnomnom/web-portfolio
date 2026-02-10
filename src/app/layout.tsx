import type { Metadata } from 'next';
import { Playfair_Display, Rajdhani } from 'next/font/google';
import './globals.css';
import { cn } from '@/utils/cn';

import SmoothScroll from '@/components/SmoothScroll';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const rajdhani = Rajdhani({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-rajdhani',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Jakkapat Kaiya | Mobile Developer',
  description: 'Portfolio of Jakkapat Kaiya - Mobile Developer specializing in React Native and Firebase.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={cn(playfair.variable, rajdhani.variable, "antialiased selection:bg-[#ea638c] selection:text-white")}>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
