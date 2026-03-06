'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function ProjectsList() {
    const projects = [
        {
            id: '01',
            slug: 'beluga',
            name: 'Beluga',
        },
        {
            id: '02',
            slug: 'internship',
            name: 'InternShip',
        },
        {
            id: '03',
            slug: 'lungeak-menu',
            name: 'Local Eatery Menu',
        },
        {
            id: '04',
            slug: 'lungeakpos',
            name: 'Basic POS System',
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

                <div className="space-y-12">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group flex flex-col md:flex-row md:items-center justify-between py-12 border-b border-[#151515]/10 last:border-0"
                        >
                            <div className="flex items-center gap-8 mb-6 md:mb-0">
                                <span className="text-sm font-medium text-[#151515]/20">{project.id}</span>
                                <h3 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tighter group-hover:text-[#89023e] transition-colors duration-500">
                                    {project.name}
                                </h3>
                            </div>

                            <Link
                                href={`/projects/${project.slug}`}
                                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#151515] text-[#FA9CC6] rounded-full text-sm font-bold hover:bg-[#89023e] hover:text-white transition-all duration-300 transform group-hover:scale-105"
                            >
                                Details
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
