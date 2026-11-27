import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { experience, profile, projects, skills } from '@/data/site';
import CountUp from '@/components/CountUp';
import Reveal from '@/components/Reveal';
import ScrollWords from '@/components/ScrollWords';
import SkillPlayground from '@/components/SkillPlayground';

const current = experience.find((job) => job.current);

export default function About() {
    const stats = [
        { value: projects.length, pad: 2, label: 'Projects built' },
        { value: projects.filter((p) => p.demo).length, pad: 2, label: 'Live on the web' },
        { value: skills.flatMap((g) => g.items).length, pad: 2, label: 'Tools in the box' },
        { value: Number(profile.education.gpa), decimals: 2, label: `GPA, ${profile.education.school}` },
    ];

    return (
        <section id="about" className="pb-28 md:pb-40">
            <div className="shell">
                <div className="grid gap-x-10 gap-y-10 lg:grid-cols-12">
                    <Reveal className="lg:col-span-3">
                        <p className="eyebrow text-ink/60">About / 03</p>
                        {current && (
                            <Link
                                href="/profile#experience-heading"
                                className="group mt-6 flex items-center gap-2.5 text-sm font-semibold text-ink/70 transition-colors hover:text-wine"
                            >
                                <span className="relative inline-flex size-2 shrink-0">
                                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-wine opacity-60" />
                                    <span className="relative inline-flex size-2 rounded-full bg-wine" />
                                </span>
                                Currently at {current.company}
                                <ArrowUpRight className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                            </Link>
                        )}
                    </Reveal>

                    <div className="lg:col-span-9">
                        <ScrollWords
                            className="display text-[clamp(1.9rem,4.6vw,4rem)] font-normal leading-[1.12]"
                            text={`I'm ${profile.name.split(' ')[0]}, a junior developer in Bangkok who cares as much about how an app *feels* as how it works. My academic path is ${profile.education.field} at ${profile.education.school}, and right now I build *backend* systems at *Biza* alongside my own *mobile* and *web* projects.`}
                        />

                        <Reveal className="mt-10">
                            <Link
                                href="/profile"
                                className="group inline-flex items-center gap-2 border-b border-ink/30 pb-1 font-semibold transition-colors hover:border-wine hover:text-wine"
                            >
                                Full profile, skills and contact
                                <ArrowUpRight className="size-4 transition-transform duration-500 ease-out-expo group-hover:rotate-45" />
                            </Link>
                        </Reveal>
                    </div>
                </div>

                <dl className="my-16 grid grid-cols-2 gap-x-6 gap-y-10 border-y border-ink/15 py-10 md:my-24 md:grid-cols-4 md:py-14">
                    {stats.map((stat, i) => (
                        <Reveal key={stat.label} delay={i * 0.07} className="flex flex-col-reverse">
                            <dt className="eyebrow mt-4 text-ink/65">{stat.label}</dt>
                            <dd className="display text-6xl font-medium leading-none text-wine md:text-8xl">
                                <CountUp value={stat.value} decimals={stat.decimals} pad={stat.pad} />
                            </dd>
                        </Reveal>
                    ))}
                </dl>

                <Reveal>
                    <SkillPlayground />
                </Reveal>
            </div>
        </section>
    );
}
