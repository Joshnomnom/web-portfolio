'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function ProjectsList() {
    const projects = [
        {
            id: '01',
            slug: 'beluga',
            name: 'Beluga',
            description: 'A social media platform engineered for high-engagement interactions, featuring robust profile management and real-time content sharing.',
            tech: 'React Native / Firebase / Expo',
            link: 'https://github.com/Joshnomnom/e.g.-Beluga-.git'
        },
        {
            id: '02',
            slug: 'internship',
            name: 'InternShip',
            description: 'A meticulous translation of enterprise web interfaces into high-performance mobile prototypes.',
            tech: 'React Native / UI Engineering',
            link: '#'
        },
        {
            id: '03',
            slug: 'lungeak-menu',
            name: 'Local Eatery Menu',
            description: 'A high-performance digital menu designed for speed and clarity, specifically optimized for mobile devices.',
            tech: 'Next.js / React / Tailwind',
            link: 'https://lungeak-menu.vercel.app'
        },
        {
            id: '04',
            slug: 'lungeakpos',
            name: 'Basic POS System',
            description: 'A lightweight, robust POS system built for small businesses to manage inventory and sales efficiently.',
            tech: 'Next.js / TypeScript / Firebase',
            link: 'https://lungeakpos.vercel.app'
        }
    ];

    return (
        <section className="pb-48 pt-0 px-12 md:px-24">
            <div className="max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-6 mb-24"
                >
                    <span className="text-xs uppercase tracking-[0.3em] text-[#151515]/30 block font-medium">
                        Selected Works / 02
                    </span>
                    <div className="flex-grow h-[1px] bg-[#151515]/10" />
                </motion.div>

                <div className="space-y-40">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="group relative"
                        >
                            <div className="flex flex-col md:flex-row gap-12 md:gap-24 relative z-10 transition-all duration-700">
                                <div className="md:w-1/4">
                                    <span className="text-sm font-medium text-[#151515]/20 block mb-2">{project.id}</span>
                                    <span className="text-xs uppercase tracking-widest text-[#89023e] font-bold block">
                                        {project.tech}
                                    </span>
                                </div>

                                <div className="md:w-3/4 group">
                                    <Link
                                        href={`/projects/${project.slug}`}
                                        className="inline-block relative px-8 py-4 -ml-8 group-hover:bg-[#151515] transition-all duration-500 ease-out"
                                    >
                                        <h3 className="text-5xl md:text-8xl lg:text-9xl font-medium text-[#151515] group-hover:text-[#FA9CC6] leading-none tracking-tighter transition-colors duration-500">
                                            {project.name}
                                        </h3>
                                    </Link>
                                    <p className="mt-12 text-xl md:text-2xl text-[#151515]/60 max-w-2xl leading-relaxed font-serif group-hover:text-[#151515] transition-colors duration-500">
                                        {project.description}
                                    </p>
                                </div>
                            </div>

                            <div className="absolute -bottom-20 left-0 w-full h-[1px] bg-[#151515]/10" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
