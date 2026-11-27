'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, type MotionValue, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { type Project, projects } from '@/data/site';
import Reveal from '@/components/Reveal';
import { cn } from '@/utils/cn';

const themes = [
    { card: 'bg-cream text-ink', chip: 'border-ink/25', kind: 'bg-ink text-blush', dark: false },
    { card: 'bg-ink text-blush', chip: 'border-blush/30', kind: 'bg-blush text-ink', dark: true },
    { card: 'bg-wine text-cream', chip: 'border-cream/35', kind: 'bg-cream text-wine', dark: true },
    { card: 'bg-blush-soft text-ink', chip: 'border-ink/25', kind: 'bg-ink text-blush', dark: false },
];

function Card({
    project,
    index,
    total,
    progress,
}: {
    project: Project;
    index: number;
    total: number;
    progress: MotionValue<number>;
}) {
    const theme = themes[index % themes.length];

    // As later cards slide over, this one shrinks back into the stack.
    const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - 1 - index) * 0.045]);

    // The media panel tilts toward the mouse.
    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const spring = { stiffness: 160, damping: 18, mass: 0.5 };
    const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), spring);
    const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), spring);

    return (
        <div className="sticky top-0 flex h-[100svh] items-center">
            <motion.article
                className="relative w-full origin-top"
                style={{ scale, top: `calc(${index} * 1.1rem + 1.5rem)` }}
            >
                <Link
                    href={`/projects/${project.slug}`}
                    data-cursor="View"
                    data-theme={theme.dark ? 'dark' : undefined}
                    onPointerMove={(e) => {
                        if (e.pointerType !== 'mouse') return;
                        const rect = e.currentTarget.getBoundingClientRect();
                        mx.set((e.clientX - rect.left) / rect.width - 0.5);
                        my.set((e.clientY - rect.top) / rect.height - 0.5);
                    }}
                    onPointerLeave={() => {
                        mx.set(0);
                        my.set(0);
                    }}
                    className={cn(
                        'group grid h-[76svh] max-h-[42rem] min-h-[30rem] grid-rows-[minmax(0,1fr)_auto] gap-6 overflow-hidden rounded-[2rem] p-5 shadow-[0_-20px_60px_-30px_rgba(21,21,21,0.5)] ring-1 ring-ink/10 md:rounded-[2.75rem] md:p-10 lg:grid-cols-2 lg:grid-rows-1 lg:gap-12',
                        theme.card,
                    )}
                >
                    {/* Text */}
                    <div className="order-2 flex flex-col justify-between gap-6 lg:order-1">
                        <p className="eyebrow hidden items-center gap-3 opacity-70 lg:flex">
                            <span>{project.id}</span>
                            <span className="h-px w-10 bg-current opacity-40" />
                            <span>
                                {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                            </span>
                        </p>

                        <div>
                            <h3 className="display text-[clamp(2.25rem,5.2vw,5rem)] font-medium leading-[0.95]">
                                {project.name}
                            </h3>
                            <p className="mt-3 max-w-md opacity-75 md:mt-5 md:text-lg">{project.tagline}</p>
                            <ul className="mt-4 flex flex-wrap gap-2 md:mt-6">
                                <li className={cn('eyebrow rounded-full px-3 py-1.5 text-[10px]', theme.kind)}>
                                    {project.kind}
                                </li>
                                {project.stack.slice(0, 3).map((tech) => (
                                    <li key={tech} className={cn('eyebrow rounded-full border px-3 py-1.5 text-[10px]', theme.chip)}>
                                        {tech}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <p className="hidden items-center gap-3 font-semibold lg:flex">
                            <span className={cn('grid size-12 place-items-center rounded-full border transition-transform duration-500 ease-out-expo group-hover:rotate-45', theme.chip)}>
                                <ArrowUpRight className="size-5" />
                            </span>
                            View project
                        </p>
                    </div>

                    {/* Media */}
                    <div className="order-1 min-h-0 [perspective:1200px] lg:order-2">
                        <motion.div
                            className="relative size-full overflow-hidden rounded-[1.5rem] bg-blush md:rounded-[2rem]"
                            style={{ rotateX, rotateY }}
                        >
                            <Image
                                src={project.image.src}
                                alt={project.image.alt}
                                fill
                                sizes="(min-width: 1024px) 40vw, 90vw"
                                className={cn(
                                    'transition-transform duration-700 ease-out-expo group-hover:scale-105',
                                    project.image.fit === 'cover' ? 'object-cover' : 'object-contain p-3 md:p-6',
                                )}
                            />
                        </motion.div>
                    </div>
                </Link>
            </motion.article>
        </div>
    );
}

/** Projects as a deck: each card pins, then the next one slides over it. */
export default function ProjectsList() {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

    return (
        <section id="work" className="pt-20 md:pt-28">
            <div className="shell">
                <Reveal className="flex items-end justify-between gap-6">
                    <div>
                        <p className="eyebrow mb-5 text-ink/60">Selected works / 01</p>
                        <h2 className="display text-5xl font-medium leading-none md:text-7xl">
                            Things I&rsquo;ve <em className="text-wine">built</em>
                        </h2>
                    </div>
                    <p className="eyebrow hidden text-ink/60 sm:block">
                        {String(projects.length).padStart(2, '0')} projects &middot; keep scrolling
                    </p>
                </Reveal>

                <div ref={ref} className="relative">
                    {projects.map((project, index) => (
                        <Card
                            key={project.slug}
                            project={project}
                            index={index}
                            total={projects.length}
                            progress={scrollYProgress}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
