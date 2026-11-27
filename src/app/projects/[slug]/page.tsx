import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Github, Globe } from 'lucide-react';
import AutoVideo from '@/components/AutoVideo';
import ImageReveal from '@/components/ImageReveal';
import Magnetic from '@/components/Magnetic';
import Reveal from '@/components/Reveal';
import SplitText from '@/components/SplitText';
import { getNextProject, getProject, projects } from '@/data/site';

type Props = { params: Promise<{ slug: string }> };

// Every project page is rendered to static HTML at build time.
export function generateStaticParams() {
    return projects.map((project) => ({ slug: project.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const project = getProject(slug);
    if (!project) return {};

    return {
        title: `${project.name} — ${project.kind}`,
        description: project.description,
        alternates: { canonical: `/projects/${project.slug}` },
        openGraph: {
            title: `${project.name} — ${project.kind}`,
            description: project.description,
            url: `/projects/${project.slug}`,
            images: [{ url: project.image.src, width: project.image.width, height: project.image.height, alt: project.image.alt }],
        },
    };
}

export default async function ProjectPage({ params }: Props) {
    const { slug } = await params;
    const project = getProject(slug);
    if (!project) notFound();

    const next = getNextProject(project.slug);
    const isTall = project.image.height > project.image.width * 1.2;

    return (
        <article>
            <header className="relative overflow-clip pb-14 pt-32 md:pb-20 md:pt-44">
                <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black_50%,transparent)]">
                    <div className="absolute -right-40 -top-40 size-[36rem] rounded-full bg-rose/35 blur-[120px]" />
                </div>

                <div className="shell">
                    <Reveal y={12}>
                        <Link
                            href="/#work"
                            className="eyebrow group mb-12 inline-flex items-center gap-2 text-ink/70 transition-colors hover:text-wine"
                        >
                            <ArrowLeft className="size-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
                            All work
                        </Link>
                    </Reveal>

                    <div className="grid gap-x-10 gap-y-10 lg:grid-cols-12 lg:items-end">
                        <Reveal className="lg:col-span-8">
                            <p className="eyebrow mb-6 flex items-center gap-3 text-ink/70">
                                <span className="text-wine">{project.id}</span>
                                <span className="h-px w-8 bg-ink/30" />
                                {project.kind}
                            </p>
                            <h1 className="display text-[clamp(3rem,10vw,8.5rem)] font-medium leading-[0.92]">
                                <SplitText text={project.name} delay={0.35} />
                            </h1>
                        </Reveal>

                        <Reveal className="lg:col-span-4" delay={0.1}>
                            <p className="text-lg leading-relaxed text-ink/75 md:text-xl">{project.description}</p>

                            {(project.demo || project.github) && (
                                <div className="mt-8 flex flex-wrap gap-3">
                                    {project.demo && (
                                        <Magnetic><a
                                            href={project.demo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group inline-flex items-center gap-2 rounded-full bg-wine px-6 py-3.5 font-semibold text-cream transition-colors duration-300 hover:bg-ink"
                                        >
                                            <Globe className="size-4" />
                                            Live demo
                                            <ArrowUpRight className="size-4 transition-transform duration-500 ease-out-expo group-hover:rotate-45" />
                                        </a></Magnetic>
                                    )}
                                    {project.github && (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group inline-flex items-center gap-2 rounded-full border border-ink/30 px-6 py-3.5 font-semibold transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-blush"
                                        >
                                            <Github className="size-4" />
                                            Source code
                                            <ArrowUpRight className="size-4 transition-transform duration-500 ease-out-expo group-hover:rotate-45" />
                                        </a>
                                    )}
                                </div>
                            )}
                        </Reveal>
                    </div>
                </div>
            </header>

            <div className="shell pb-24 md:pb-36">
                <div className="grid gap-x-12 gap-y-16 lg:grid-cols-12">
                    {/* Media */}
                    <div className="space-y-6 lg:col-span-7">
                        <ImageReveal
                            className={
                                isTall
                                    ? 'mx-auto max-w-sm shadow-[0_40px_80px_-30px_rgba(21,21,21,0.6)]'
                                    : 'bg-blush-soft/60'
                            }
                        >
                            <Image
                                src={project.image.src}
                                alt={project.image.alt}
                                width={project.image.width}
                                height={project.image.height}
                                priority
                                sizes="(min-width: 1024px) 55vw, 100vw"
                                className={isTall ? 'h-auto w-full' : 'h-auto w-full p-4 md:p-8'}
                            />
                        </ImageReveal>

                        {project.video && (
                            <Reveal>
                                <figure className="rounded-[2rem] bg-ink p-3 md:p-4">
                                    <AutoVideo src={project.video} label={`Screen recording of ${project.name}`} />
                                    <figcaption className="eyebrow px-2 pb-1 pt-4 text-[10px] text-cream/60">
                                        Screen recording
                                    </figcaption>
                                </figure>
                            </Reveal>
                        )}
                    </div>

                    {/* Details */}
                    <div className="lg:col-span-5">
                        <div className="lg:sticky lg:top-28">
                            <Reveal>
                                <h2 className="eyebrow mb-6 text-wine">Key features</h2>
                                <ol className="border-b border-ink/15">
                                    {project.features.map((feature, i) => (
                                        <li
                                            key={feature}
                                            className="group flex items-baseline gap-5 border-t border-ink/15 py-5 transition-[padding] duration-500 ease-out-expo hover:pl-2"
                                        >
                                            <span className="font-mono text-xs text-ink/55 transition-colors group-hover:text-wine">
                                                {String(i + 1).padStart(2, '0')}
                                            </span>
                                            <span className="text-lg font-medium leading-snug">{feature}</span>
                                        </li>
                                    ))}
                                </ol>
                            </Reveal>

                            <Reveal className="mt-12" delay={0.1}>
                                <h2 className="eyebrow mb-6 text-wine">Built with</h2>
                                <ul className="flex flex-wrap gap-2">
                                    {project.stack.map((tech) => (
                                        <li key={tech} className="rounded-full border border-ink/25 px-4 py-2 text-sm font-medium">
                                            {tech}
                                        </li>
                                    ))}
                                </ul>
                            </Reveal>
                        </div>
                    </div>
                </div>
            </div>

            {/* Next project */}
            <Link
                href={`/projects/${next.slug}`}
                data-cursor="Next"
                className="group block border-t border-ink/15 transition-colors duration-700 hover:bg-blush-soft/60"
            >
                <div className="shell flex items-center justify-between gap-6 py-14 md:py-20">
                    <div className="min-w-0">
                        <p className="eyebrow mb-4 text-ink/60">Next project / {next.id}</p>
                        <p className="display text-[clamp(2.25rem,7vw,6rem)] font-medium leading-none transition-[transform,color] duration-700 ease-out-expo group-hover:translate-x-3 group-hover:text-wine">
                            {next.name}
                        </p>
                    </div>
                    <span className="grid size-14 shrink-0 place-items-center rounded-full border border-ink/25 transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-wine group-hover:bg-wine group-hover:text-cream md:size-24">
                        <ArrowUpRight className="size-6 md:size-9" />
                    </span>
                </div>
            </Link>
        </article>
    );
}
