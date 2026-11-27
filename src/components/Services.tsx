import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getProject, services } from '@/data/site';
import Reveal from '@/components/Reveal';

/** "What I do": rows that flood with ink on hover. */
export default function Services() {
    return (
        <section id="services" className="py-24 md:py-36">
            <div className="shell">
                <Reveal className="mb-12 md:mb-16">
                    <p className="eyebrow mb-5 text-ink/60">What I do / 02</p>
                    <h2 className="display text-5xl font-medium leading-none md:text-7xl">
                        Three things, done <em className="text-wine">properly</em>
                    </h2>
                </Reveal>

                <ul className="border-b border-ink/15">
                    {services.map((service, i) => (
                        <li key={service.title}>
                            <Reveal delay={i * 0.06} y={20}>
                                <div
                                    data-theme="dark"
                                    className="group relative isolate grid gap-x-10 gap-y-5 overflow-hidden border-t border-ink/15 px-1 py-8 transition-[padding,color] duration-700 ease-out-expo hover:px-6 hover:text-blush md:grid-cols-12 md:items-center md:py-10 md:hover:px-10"
                                >
                                    <span
                                        aria-hidden
                                        className="absolute inset-0 -z-10 origin-bottom scale-y-0 rounded-3xl bg-ink transition-transform duration-700 ease-out-expo group-hover:scale-y-100"
                                    />
                                    <span className="eyebrow opacity-60 md:col-span-1">{String(i + 1).padStart(2, '0')}</span>
                                    <h3 className="display text-[clamp(2.25rem,5.5vw,4.75rem)] font-medium leading-none md:col-span-5">
                                        {service.title}
                                    </h3>
                                    <div className="md:col-span-6">
                                        <p className="max-w-md text-lg opacity-80">{service.blurb}</p>
                                        <ul className="mt-4 flex flex-wrap gap-2">
                                            {service.tools.map((tool) => (
                                                <li key={tool} className="eyebrow rounded-full border border-current/30 px-3 py-1.5 text-[10px]">
                                                    {tool}
                                                </li>
                                            ))}
                                        </ul>
                                        {service.projects.length > 0 && (
                                            <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-semibold">
                                                {service.projects.map((slug) => {
                                                    const project = getProject(slug);
                                                    return (
                                                        project && (
                                                            <Link
                                                                key={slug}
                                                                href={`/projects/${slug}`}
                                                                className="inline-flex items-center gap-1 underline decoration-current/30 underline-offset-4 hover:decoration-current"
                                                            >
                                                                {project.name}
                                                                <ArrowUpRight className="size-3.5" />
                                                            </Link>
                                                        )
                                                    );
                                                })}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </Reveal>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
