'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { profile } from '@/data/site';
import LocalTime from '@/components/LocalTime';
import Magnetic from '@/components/Magnetic';
import ParticleField from '@/components/ParticleField';
import { useIntroReady } from '@/components/Providers';
import { easeOutExpo } from '@/components/Reveal';

const chips = [
    { label: 'React Native', className: '-left-6 top-[18%] md:-left-16', rotate: -8, delay: '0s' },
    { label: 'Figma', className: '-right-3 top-[38%] md:-right-10', rotate: 7, delay: '-2s' },
    { label: 'Firebase', className: 'right-2 bottom-[9%] md:-right-6', rotate: -5, delay: '-4s' },
];

export default function Hero() {
    const ready = useIntroReady();
    const ref = useRef<HTMLElement>(null);

    // Scroll: the text drifts up and fades while the portrait lags behind.
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
    const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);
    const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
    const portraitY = useTransform(scrollYProgress, [0, 1], [0, 90]);

    // Mouse: the portrait card tilts toward the pointer.
    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const spring = { stiffness: 120, damping: 18, mass: 0.6 };
    const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), spring);
    const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), spring);
    const shiftX = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), spring);

    const fadeUp = (delay: number) => ({
        initial: { opacity: 0, y: 24 },
        animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
        transition: { duration: 0.9, delay, ease: easeOutExpo },
    });

    return (
        <section
            ref={ref}
            className="relative overflow-clip pb-16 pt-32 md:pb-24 md:pt-44"
            onPointerMove={(e) => {
                if (e.pointerType !== 'mouse') return;
                mx.set(e.clientX / window.innerWidth - 0.5);
                my.set(e.clientY / window.innerHeight - 0.5);
            }}
        >
            {/* Slow-drifting colour blooms */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black_50%,transparent)]"
            >
                <div className="absolute -right-40 -top-40 size-[38rem] animate-drift rounded-full bg-rose/45 blur-[120px]" />
                <div className="absolute -left-40 top-1/2 size-[30rem] animate-drift rounded-full bg-cream/55 blur-[120px] [animation-delay:-9s]" />
            </div>

            {/* Dot field that leans away from the cursor */}
            <ParticleField className="pointer-events-none absolute inset-0 -z-10" />

            <div className="shell grid items-end gap-x-10 gap-y-14 lg:grid-cols-12">
                <motion.div className="lg:col-span-8" style={{ y: textY, opacity: textOpacity }}>
                    <motion.p
                        {...fadeUp(0.05)}
                        className="eyebrow mb-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-ink/70"
                    >
                        <span className="relative inline-flex size-2">
                            <span className="absolute inline-flex size-full animate-ping rounded-full bg-wine opacity-60" />
                            <span className="relative inline-flex size-2 rounded-full bg-wine" />
                        </span>
                        {profile.role}
                        <span className="text-ink/30">/</span>
                        {profile.locationShort}
                        <span className="text-ink/30">/</span>
                        <LocalTime timeZone={profile.timeZone} />
                    </motion.p>

                    <h1 className="display text-[clamp(3rem,8.2vw,7.75rem)] font-medium leading-[0.92]">
                        {profile.headline.map((word, i) => (
                            <span key={word}>
                                {/* Each word slides up out of its own mask */}
                                <span className="-mx-[0.08em] -mb-[0.16em] inline-block overflow-hidden px-[0.08em] pb-[0.16em] align-bottom">
                                    <motion.span
                                        className={
                                            word === profile.headlineAccent
                                                ? 'inline-block italic text-wine'
                                                : 'inline-block'
                                        }
                                        initial={{ y: '115%', rotate: 6 }}
                                        animate={ready ? { y: 0, rotate: 0 } : { y: '115%', rotate: 6 }}
                                        transition={{ duration: 1.1, delay: 0.1 + i * 0.08, ease: easeOutExpo }}
                                    >
                                        {word}
                                    </motion.span>
                                </span>{' '}
                            </span>
                        ))}
                    </h1>

                    <motion.p {...fadeUp(0.7)} className="mt-10 max-w-xl text-lg leading-relaxed text-ink/75 md:text-xl">
                        {profile.intro}
                    </motion.p>

                    <motion.div {...fadeUp(0.85)} className="mt-10 flex flex-wrap items-center gap-4">
                        <Magnetic>
                            <a
                                href="#work"
                                className="group inline-flex items-center gap-3 rounded-full bg-ink py-2 pl-7 pr-2 font-semibold text-blush transition-colors duration-300 hover:bg-wine hover:text-cream"
                            >
                                See my work
                                <span className="relative grid size-10 place-items-center overflow-hidden rounded-full bg-blush text-ink">
                                    <ArrowDown className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-y-8" />
                                    <ArrowDown className="absolute size-4 -translate-y-8 transition-transform duration-500 ease-out-expo group-hover:translate-y-0" />
                                </span>
                            </a>
                        </Magnetic>
                        <Magnetic>
                            <Link
                                href="/profile"
                                className="group inline-flex items-center gap-2 rounded-full border border-ink/25 px-7 py-4 font-semibold transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-blush"
                            >
                                Profile &amp; skills
                                <ArrowUpRight className="size-4 transition-transform duration-500 ease-out-expo group-hover:rotate-45" />
                            </Link>
                        </Magnetic>
                    </motion.div>
                </motion.div>

                <motion.div
                    className="relative mx-auto w-full max-w-[19rem] [perspective:1000px] lg:col-span-4 lg:max-w-none"
                    initial={{ opacity: 0, y: 60, scale: 0.92 }}
                    animate={ready ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 60, scale: 0.92 }}
                    transition={{ duration: 1.3, delay: 0.3, ease: easeOutExpo }}
                >
                    <motion.div style={{ rotateX, rotateY, y: portraitY, transformStyle: 'preserve-3d' }}>
                        <div className="relative aspect-[4/5] overflow-hidden rounded-b-[2rem] rounded-t-[999px] bg-gradient-to-b from-wine to-[#4a0122] shadow-[0_40px_80px_-30px_rgba(137,2,62,0.6)]">
                            <motion.div className="absolute inset-0" style={{ x: shiftX }}>
                                <Image
                                    src={profile.portrait.src}
                                    alt={`Portrait of ${profile.name}`}
                                    fill
                                    priority
                                    sizes="(min-width: 1024px) 30vw, 19rem"
                                    className="origin-bottom scale-[0.94] object-cover object-[66%_100%]"
                                />
                            </motion.div>
                        </div>

                        {/* Floating stack chips */}
                        {chips.map((chip) => (
                            <span
                                key={chip.label}
                                aria-hidden
                                className={`eyebrow absolute animate-float rounded-full bg-cream px-4 py-2.5 text-[10px] text-ink shadow-[0_12px_30px_-10px_rgba(21,21,21,0.45)] ${chip.className}`}
                                style={
                                    {
                                        rotate: `${chip.rotate}deg`,
                                        animationDelay: chip.delay,
                                        '--float-rotate': `${-chip.rotate / 2}deg`,
                                        transform: 'translateZ(60px)',
                                    } as React.CSSProperties
                                }
                            >
                                {chip.label}
                            </span>
                        ))}

                        {/* Spinning seal */}
                        <div className="absolute -left-6 bottom-6 size-28 md:-left-10 md:size-32" style={{ transform: 'translateZ(40px)' }}>
                            <svg viewBox="0 0 120 120" className="size-full animate-spin-slow" aria-hidden>
                                <circle cx="60" cy="60" r="60" className="fill-ink" />
                                <defs>
                                    <path id="seal" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
                                </defs>
                                <text className="fill-blush font-mono text-[10px] uppercase">
                                    <textPath href="#seal" textLength="268" lengthAdjust="spacing">
                                        Mobile ✦ Web ✦ Design ✦ Bangkok ✦
                                    </textPath>
                                </text>
                            </svg>
                            <span aria-hidden className="display absolute inset-0 grid place-items-center text-2xl italic text-blush">
                                {profile.initials}
                            </span>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
