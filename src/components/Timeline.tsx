'use client';

import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { experience, profile } from '@/data/site';
import Reveal from '@/components/Reveal';
import { cn } from '@/utils/cn';

type Row = {
    period: string;
    title: string;
    place: string;
    detail: string;
    tags: string[];
    current?: boolean;
};

const rows: Row[] = [
    ...experience.map((job) => ({
        period: job.period,
        title: job.role,
        place: job.company,
        detail: job.summary,
        tags: job.stack,
        current: job.current,
    })),
    {
        period: 'Graduated',
        title: profile.education.degree,
        place: profile.education.school,
        detail: `${profile.education.field} — GPA ${profile.education.gpa}`,
        tags: [],
    },
];

/** Work + education as a rail that fills with ink as you scroll past it. */
export default function Timeline() {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.6'] });

    return (
        <div ref={ref} className="relative">
            <div className="absolute left-[7px] top-2 bottom-2 w-px bg-ink/15 md:left-[9px]">
                <motion.div className="h-full w-full origin-top bg-wine" style={{ scaleY: scrollYProgress }} />
            </div>

            <ul className="space-y-14 pl-9 md:pl-12">
                {rows.map((row, i) => (
                    <Reveal key={`${row.place}-${i}`} delay={i * 0.08} y={20}>
                        <li className="relative">
                            <span
                                aria-hidden
                                className={cn(
                                    'absolute -left-9 top-1 grid size-4 place-items-center rounded-full ring-4 ring-cream md:-left-12',
                                    row.current ? 'bg-wine' : 'bg-ink/30',
                                )}
                            >
                                {row.current && (
                                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-wine opacity-60" />
                                )}
                            </span>

                            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                                <h3 className="display text-2xl font-medium leading-tight md:text-3xl">{row.title}</h3>
                                <span className="eyebrow shrink-0 text-wine">{row.period}</span>
                            </div>
                            <p className="mt-1 font-semibold text-ink/80">{row.place}</p>
                            <p className="mt-3 max-w-xl text-ink/70">{row.detail}</p>

                            {row.tags.length > 0 && (
                                <ul className="mt-4 flex flex-wrap gap-2">
                                    {row.tags.map((tag) => (
                                        <li key={tag} className="eyebrow rounded-full border border-ink/20 px-3 py-1.5 text-[10px] text-ink/70">
                                            {tag}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    </Reveal>
                ))}
            </ul>
        </div>
    );
}
