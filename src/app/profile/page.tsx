import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Github, GraduationCap, Mail, MapPin, Phone } from 'lucide-react';
import Reveal from '@/components/Reveal';
import SkillMeter from '@/components/SkillMeter';
import SplitText from '@/components/SplitText';
import Timeline from '@/components/Timeline';
import { profile, projects, skills } from '@/data/site';

export const metadata: Metadata = {
    title: 'Profile',
    description: `Skills, education and contact details for ${profile.name}, ${profile.role.toLowerCase()} in ${profile.location}.`,
    alternates: { canonical: '/profile' },
};

const contactLink =
    'group flex items-center gap-4 border-t border-ink/15 py-4 transition-colors hover:text-wine';

export default function ProfilePage() {
    return (
        <>
            <section className="relative overflow-clip pb-20 pt-32 md:pb-28 md:pt-44">
                <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black_50%,transparent)]">
                    <div className="absolute -left-40 -top-40 size-[36rem] rounded-full bg-rose/35 blur-[120px]" />
                </div>

                <div className="shell grid gap-x-12 gap-y-12 lg:grid-cols-12 lg:items-end">
                    <Reveal className="lg:col-span-4">
                        <div className="relative mx-auto aspect-square w-full max-w-xs overflow-hidden rounded-[2.5rem] bg-gradient-to-b from-wine to-[#4a0122] shadow-[0_40px_80px_-30px_rgba(137,2,62,0.6)] lg:mx-0 lg:max-w-none">
                            <Image
                                src={profile.portrait.src}
                                alt={`Portrait of ${profile.name}`}
                                fill
                                priority
                                sizes="(min-width: 1024px) 30vw, 20rem"
                                className="origin-bottom scale-110 object-cover object-[60%_100%]"
                            />
                        </div>
                    </Reveal>

                    <div className="lg:col-span-8">
                        <Reveal>
                            <p className="eyebrow mb-6 text-wine">{profile.role}</p>
                            <h1 className="display text-[clamp(3rem,9vw,7.5rem)] font-medium leading-[0.92]">
                                <SplitText text={profile.name} delay={0.35} />
                            </h1>
                            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink/75 md:text-xl">
                                {profile.intro}
                            </p>
                        </Reveal>

                        <Reveal delay={0.1}>
                            <ul className="mt-10 grid border-b border-ink/15 text-lg sm:grid-cols-2 sm:gap-x-10">
                                {profile.emails.map((email) => (
                                    <li key={email}>
                                        <a href={`mailto:${email}`} className={contactLink}>
                                            <Mail className="size-5 shrink-0 text-wine" />
                                            <span className="min-w-0 break-all">{email}</span>
                                        </a>
                                    </li>
                                ))}
                                <li>
                                    <a href={profile.phone.href} className={contactLink}>
                                        <Phone className="size-5 shrink-0 text-wine" />
                                        {profile.phone.display}
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href={profile.github.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={contactLink}
                                    >
                                        <Github className="size-5 shrink-0 text-wine" />
                                        <span className="min-w-0 break-all">{profile.github.label}</span>
                                        <ArrowUpRight className="ml-auto size-4 shrink-0 transition-transform duration-500 ease-out-expo group-hover:rotate-45" />
                                    </a>
                                </li>
                                <li className="flex items-center gap-4 border-t border-ink/15 py-4">
                                    <MapPin className="size-5 shrink-0 text-wine" />
                                    {profile.location}
                                </li>
                                <li className="flex items-center gap-4 border-t border-ink/15 py-4">
                                    <GraduationCap className="size-5 shrink-0 text-wine" />
                                    <span>
                                        {profile.education.school}
                                        <span className="text-ink/60"> · GPA {profile.education.gpa}</span>
                                    </span>
                                </li>
                            </ul>
                        </Reveal>
                    </div>
                </div>
            </section>

            <section aria-labelledby="experience-heading" className="pb-24 md:pb-36">
                <div className="shell">
                    <Reveal className="mb-10 md:mb-14">
                        <p className="eyebrow mb-5 text-ink/60">Experience</p>
                        <h2 id="experience-heading" className="display text-5xl font-medium leading-none md:text-7xl">
                            Where I&rsquo;ve <em className="text-wine">worked</em>
                        </h2>
                    </Reveal>

                    <Timeline />
                </div>
            </section>

            <section aria-labelledby="skills-heading" className="pb-24 md:pb-36">
                <div className="shell">
                    <Reveal className="mb-10 md:mb-14">
                        <p className="eyebrow mb-5 text-ink/60">Toolbox</p>
                        <h2 id="skills-heading" className="display text-5xl font-medium leading-none md:text-7xl">
                            Skills, <em className="text-wine">honestly</em> rated
                        </h2>
                    </Reveal>

                    <div className="grid gap-5 md:grid-cols-2">
                        {skills.map((group, i) => (
                            <Reveal key={group.category} delay={(i % 2) * 0.08}>
                                <div className="h-full rounded-[2rem] bg-cream/45 p-7 ring-1 ring-ink/5 md:p-9">
                                    <h3 className="eyebrow mb-3 flex items-center justify-between text-wine">
                                        {group.category}
                                        <span className="text-ink/40">{String(i + 1).padStart(2, '0')}</span>
                                    </h3>
                                    <div className="divide-y divide-ink/10">
                                        {group.items.map((skill) => (
                                            <SkillMeter key={skill.name} skill={skill} />
                                        ))}
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section aria-labelledby="projects-heading" className="pb-28 md:pb-40">
                <div className="shell">
                    <Reveal className="mb-10 md:mb-14">
                        <p className="eyebrow mb-5 text-ink/60">Projects</p>
                        <h2 id="projects-heading" className="display text-5xl font-medium leading-none md:text-7xl">
                            Where I used <em className="text-wine">them</em>
                        </h2>
                    </Reveal>

                    <ul className="grid gap-5 sm:grid-cols-2">
                        {projects.map((project, i) => (
                            <li key={project.slug}>
                                <Reveal delay={(i % 2) * 0.08} className="h-full">
                                    <Link
                                        href={`/projects/${project.slug}`}
                                        data-cursor="View"
                                        className="group flex h-full flex-col overflow-hidden rounded-[2rem] bg-cream/45 ring-1 ring-ink/5 transition-[background-color,box-shadow] duration-500 hover:bg-cream/80 hover:shadow-[0_30px_60px_-30px_rgba(137,2,62,0.5)]"
                                    >
                                        <div className="relative aspect-[16/10] overflow-hidden bg-blush">
                                            <Image
                                                src={project.image.src}
                                                alt={project.image.alt}
                                                fill
                                                sizes="(min-width: 640px) 45vw, 100vw"
                                                className={`transition-transform duration-700 ease-out-expo group-hover:scale-105 ${project.image.fit === 'cover' ? 'object-cover' : 'object-contain p-4'}`}
                                            />
                                        </div>
                                        <div className="flex flex-1 items-end justify-between gap-4 p-7">
                                            <div>
                                                <p className="eyebrow mb-3 text-[10px] text-ink/60">
                                                    {project.id} · {project.kind}
                                                </p>
                                                <h3 className="display text-3xl font-medium leading-none transition-colors group-hover:text-wine md:text-4xl">
                                                    {project.name}
                                                </h3>
                                                <p className="mt-3 text-ink/70">{project.tagline}</p>
                                            </div>
                                            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-blush transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:bg-wine group-hover:text-cream">
                                                <ArrowUpRight className="size-5" />
                                            </span>
                                        </div>
                                    </Link>
                                </Reveal>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </>
    );
}
