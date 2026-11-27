import type { Metadata, Viewport } from 'next';
import { Fraunces, Instrument_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Providers from '@/components/Providers';
import SmoothScroll from '@/components/SmoothScroll';
import { profile, siteUrl } from '@/data/site';

const fraunces = Fraunces({
    subsets: ['latin'],
    style: ['normal', 'italic'],
    axes: ['SOFT', 'opsz'],
    variable: '--font-fraunces',
    display: 'swap',
});

const instrument = Instrument_Sans({
    subsets: ['latin'],
    variable: '--font-instrument',
    display: 'swap',
});

const jetbrains = JetBrains_Mono({
    subsets: ['latin'],
    variable: '--font-jetbrains',
    display: 'swap',
});

const description = `Portfolio of ${profile.name} — a ${profile.role.toLowerCase()} in ${profile.location} building with React Native, Next.js and Firebase.`;

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: {
        default: `${profile.name} | ${profile.role}`,
        template: `%s | ${profile.name}`,
    },
    description,
    authors: [{ name: profile.name, url: profile.github.href }],
    creator: profile.name,
    alternates: { canonical: '/' },
    openGraph: {
        type: 'website',
        siteName: profile.name,
        title: `${profile.name} | ${profile.role}`,
        description,
        url: '/',
        locale: 'en_US',
    },
    twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
    themeColor: '#fa9cc6',
};

const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.role,
    email: `mailto:${profile.email}`,
    url: siteUrl,
    sameAs: [profile.github.href],
    address: { '@type': 'PostalAddress', addressLocality: 'Bangkok', addressCountry: 'TH' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: profile.education.school },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            id="top"
            className={`${fraunces.variable} ${instrument.variable} ${jetbrains.variable}`}
        >
            <body className="flex flex-col font-sans antialiased">
                <a
                    href="#main"
                    className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-blush"
                >
                    Skip to content
                </a>
                {/* Without JavaScript the intro curtains would never lift, so hide them. */}
                <noscript>
                    <style>{'.js-curtain{display:none!important}'}</style>
                </noscript>
                <Providers>
                    <SmoothScroll />
                    <Header />
                    <main id="main" className="flex-grow">
                        {children}
                    </main>
                    <Footer />
                </Providers>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
                />
            </body>
        </html>
    );
}
