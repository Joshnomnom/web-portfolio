import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { cn } from '@/utils/cn';

import SmoothScroll from '@/components/SmoothScroll';
import Navigation from '@/components/Navigation';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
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
      <body className={cn(inter.variable, "antialiased selection:bg-coffee-300 selection:text-coffee-900")}>
        <SmoothScroll />
        <Navigation />
        {children}
      </body>
    </html>
  );
}
