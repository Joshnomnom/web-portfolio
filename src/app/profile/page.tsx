'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, Github, ArrowRight, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const skills = {
    Languages: [
        { name: 'JavaScript', rating: 6 },
        { name: 'TypeScript', rating: 6 },
        { name: 'PHP', rating: 4 },
        { name: 'SQL', rating: 4 },
    ],
    Frameworks: [
        { name: 'React', rating: 6 },
        { name: 'Next.js', rating: 5 },
        { name: 'React Native', rating: 6 },
    ],
    'Backend / Database': [
        { name: 'Firebase', rating: 6 },
        { name: 'MySQL', rating: 4 },
        { name: 'MongoDB', rating: 4 },
        { name: 'SQLite', rating: 4 },
    ],
    Tools: [
        { name: 'Git', rating: 7 },
        { name: 'Expo', rating: 6 },
        { name: 'Figma', rating: 8 },
        { name: 'Docker', rating: 3 },
    ],
};

const projects = [
    { name: 'Beluga', slug: 'beluga' },
    { name: 'InternShip', slug: 'internship' },
    { name: 'Local Eatery Menu', slug: 'lungeak-menu' },
    { name: 'Basic POS System', slug: 'lungeakpos' },
];

export default function ProfilePage() {
    return (
        <main className="min-h-screen bg-[#FA9CC6] text-[#151515] selection:bg-[#ea638c] selection:text-white flex flex-col">
            <Header />

            <section className="flex-grow pt-40 pb-24 px-12 md:px-24">
                <div className="max-w-4xl mx-auto">
                    {/* Hero Info */}
                    <div className="flex flex-col md:flex-row gap-12 items-start mb-24">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            className="w-48 h-48 rounded-3xl overflow-hidden border-4 border-[#151515]/5"
                        >
                            <img
                                src="/images/hero/me2.png"
                                alt="Jakkapat Kaiya"
                                className="w-full h-full object-cover"
                            />
                        </motion.div>

                        <div className="flex-grow">
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                                className="text-6xl md:text-7xl font-bold tracking-tighter mb-6"
                            >
                                Jakkapat Kaiya
                            </motion.h1>

                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.3, duration: 0.6 }}
                                className="space-y-4"
                            >
                                <div className="flex items-center gap-4 text-xl">
                                    <Mail className="w-6 h-6 text-[#89023e]" />
                                    <span>jakkapat.kai@gmail.com, gogo01helo@gmail.com</span>
                                </div>
                                <div className="flex items-center gap-4 text-xl">
                                    <Phone className="w-6 h-6 text-[#89023e]" />
                                    <span>0650236086</span>
                                </div>
                                <div className="flex items-center gap-4 text-xl">
                                    <Github className="w-6 h-6 text-[#89023e]" />
                                    <a href="https://github.com/Joshnomnom" target="_blank" rel="noopener noreferrer" className="hover:text-[#89023e] transition-colors underline decoration-[#89023e]/30 underline-offset-8">
                                        github.com/Joshnomnom
                                    </a>
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    {/* Skills Grid */}
                    <div className="grid md:grid-cols-2 gap-16 mb-32">
                        {Object.entries(skills).map(([category, items], idx) => (
                            <motion.div
                                key={category}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1, duration: 0.8 }}
                                viewport={{ once: true }}
                            >
                                <h2 className="text-xs uppercase tracking-[0.4em] text-[#89023e] font-bold mb-8">{category}</h2>
                                <div className="space-y-6">
                                    {items.map((skill) => (
                                        <div key={skill.name} className="group">
                                            <div className="flex justify-between items-end mb-2">
                                                <span className="text-lg font-medium">{skill.name}</span>
                                                <span className="text-xs text-[#151515]/40">{skill.rating}/10</span>
                                            </div>
                                            <div className="h-[2px] w-full bg-[#151515]/5 overflow-hidden">
                                                <motion.div
                                                    initial={{ x: '-100%' }}
                                                    whileInView={{ x: `${(skill.rating / 10) * 100 - 100}%` }}
                                                    transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                                                    viewport={{ once: true }}
                                                    className="h-full bg-[#89023e]"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Projects Section */}
                    <div className="mb-24">
                        <h2 className="text-xs uppercase tracking-[0.4em] text-[#89023e] font-bold mb-12">Projects</h2>
                        <div className="grid gap-6">
                            {projects.map((project, idx) => (
                                <motion.div
                                    key={project.slug}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    viewport={{ once: true }}
                                    className="group flex justify-between items-center p-8 bg-white/30 backdrop-blur-md rounded-2xl hover:bg-white/50 transition-all duration-500 border border-transparent hover:border-[#89023e]/10"
                                >
                                    <h3 className="text-2xl font-semibold tracking-tight">{project.name}</h3>
                                    <Link
                                        href={`/projects/${project.slug}`}
                                        className="flex items-center gap-2 px-6 py-3 bg-[#151515] text-[#FA9CC6] rounded-full text-sm font-bold hover:bg-[#89023e] hover:text-white transition-all duration-300 group-hover:scale-105"
                                    >
                                        Details
                                        <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
