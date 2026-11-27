'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { Search } from 'lucide-react';
import { profile } from '@/data/site';
import Magnetic from '@/components/Magnetic';
import StatusTicker from '@/components/StatusTicker';
import { useIntroReady } from '@/components/Providers';
import { cn } from '@/utils/cn';

const links = [
    { href: '/#work', label: 'Work' },
    { href: '/#about', label: 'About' },
    { href: '/profile', label: 'Profile' },
];

export default function Header() {
    const { scrollY, scrollYProgress } = useScroll();
    const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });
    const ready = useIntroReady();
    const [hidden, setHidden] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Tuck the bar away while reading down the page, bring it back on the way up.
    useMotionValueEvent(scrollY, 'change', (y) => {
        const previous = scrollY.getPrevious() ?? 0;
        setScrolled(y > 24);
        setHidden(y > 240 && y > previous);
    });

    return (
        <motion.header
            className="fixed inset-x-0 top-0 z-50"
            initial={{ y: '-100%' }}
            animate={{ y: hidden || !ready ? '-100%' : '0%' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            onFocusCapture={() => setHidden(false)}
        >
            <div
                aria-hidden={scrolled || undefined}
                className={cn(
                    'overflow-hidden transition-[max-height,opacity] duration-500 ease-out-expo',
                    scrolled ? 'max-h-0 opacity-0' : 'max-h-10 opacity-100',
                )}
            >
                <StatusTicker />
            </div>

            <div
                className={cn(
                    'transition-[background-color,backdrop-filter,border-color] duration-500 border-b',
                    scrolled
                        ? 'bg-blush/80 backdrop-blur-xl border-ink/10'
                        : 'bg-transparent border-transparent',
                )}
            >
                <div className="shell flex h-18 items-center justify-between gap-4 md:h-20">
                    <Link href="/" className="group flex flex-col leading-none">
                        <span className="display text-xl font-semibold transition-colors group-hover:text-wine md:text-2xl">
                            {profile.name}
                        </span>
                        <span className="eyebrow mt-1.5 hidden whitespace-nowrap min-[380px]:block text-[9px] tracking-[0.12em] text-wine sm:tracking-[0.22em]">{profile.role}</span>
                    </Link>

                    <nav aria-label="Main" className="flex items-center gap-1 md:gap-2">
                        <ul className="flex items-center">
                            {links.map((link) => (
                                <li key={link.href} className={link.label === 'About' ? 'hidden sm:block' : undefined}>
                                    <Link
                                        href={link.href}
                                        className="group relative block px-2.5 py-2 text-sm font-medium md:px-4"
                                    >
                                        {link.label}
                                        <span className="absolute inset-x-2.5 bottom-1 h-px origin-right scale-x-0 bg-ink transition-transform duration-500 ease-out-expo group-hover:origin-left group-hover:scale-x-100 md:inset-x-4" />
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        <button
                            type="button"
                            onClick={() => window.dispatchEvent(new Event('palette:open'))}
                            aria-label="Open quick search"
                            className="ml-1 hidden h-10 items-center gap-2 rounded-full border border-ink/20 px-3 text-sm text-ink/70 transition-colors hover:border-ink hover:text-ink min-[380px]:inline-flex md:pl-4"
                        >
                            <Search className="size-4" />
                            <kbd className="hidden font-mono text-[11px] md:inline">Ctrl K</kbd>
                        </button>

                        <Magnetic className="hidden md:inline-block">
                            <a
                                href={`mailto:${profile.email}`}
                                className="ml-2 inline-block rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-blush transition-colors duration-300 hover:bg-wine hover:text-cream"
                            >
                                Say hello
                            </a>
                        </Magnetic>

                        <Link
                            href="/profile"
                            aria-label={`${profile.name} — profile`}
                            className="group relative ml-2 hidden sm:block"
                        >
                            <span className="block size-11 overflow-hidden rounded-full bg-wine ring-2 ring-ink/10 transition-shadow duration-300 group-hover:ring-wine">
                                <Image
                                    src={profile.portrait.src}
                                    alt=""
                                    width={88}
                                    height={88}
                                    className="size-full object-cover object-[70%_20%] transition-transform duration-500 group-hover:scale-110"
                                />
                            </span>
                        </Link>
                    </nav>
                </div>
            </div>

            {/* Reading progress */}
            <motion.div
                aria-hidden
                className="h-0.5 origin-left bg-wine"
                style={{ scaleX: progress }}
            />
        </motion.header>
    );
}
