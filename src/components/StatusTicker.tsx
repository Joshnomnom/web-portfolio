import { ArrowUpRight } from 'lucide-react';
import { experience, profile } from '@/data/site';

const current = experience.find((job) => job.current);

const items = [
    current ? `Currently at ${current.company} — ${current.role}` : 'Open to new projects',
    `Based in ${profile.location}`,
    `GitHub — ${profile.github.label}`,
    `Say hello — ${profile.email}`,
];

/** Full-bleed scrolling strip of quick facts. Pure CSS loop, pauses on hover. */
export default function StatusTicker() {
    const row = (hidden: boolean) => (
        <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
            {items.map((item, i) => (
                <li key={i} className="flex items-center gap-2.5 px-5">
                    <ArrowUpRight className="size-3 shrink-0 opacity-50" />
                    <span className="eyebrow whitespace-nowrap text-[10px]">{item}</span>
                </li>
            ))}
        </ul>
    );

    return (
        <div className="relative z-40 overflow-hidden border-b border-ink/10 bg-ink text-blush">
            <div className="flex w-max py-2.5 [animation-duration:28s] animate-marquee hover:[animation-play-state:paused]">
                {row(false)}
                {row(true)}
            </div>
        </div>
    );
}
