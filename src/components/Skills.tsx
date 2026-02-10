'use client';

import { motion } from 'framer-motion';

export default function Skills() {
    const skills = [
        { name: 'React Native', url: 'https://reactnative.dev/' },
        { name: 'React', url: 'https://react.dev/' },
        { name: 'Firebase', url: 'https://firebase.google.com/' },
        { name: 'MongoDB', url: 'https://www.mongodb.com/' },
        { name: 'TypeScript', url: 'https://www.typescriptlang.org/' },
        { name: 'JavaScript', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' }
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
                        Expertise / 03
                    </span>
                    <div className="flex-grow h-[1px] bg-[#151515]/10" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-12">
                    {skills.map((skill, index) => (
                        <motion.a
                            key={skill.name}
                            href={skill.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group block"
                        >
                            <motion.div
                                whileHover={{
                                    backgroundColor: '#151515',
                                    paddingLeft: '1.25rem',
                                    paddingRight: '1.25rem',
                                }}
                                className="inline-block py-4 -ml-5 transition-all duration-500 ease-out rounded-sm border-l-2 border-[#89023e]/10 hover:border-[#89023e]"
                            >
                                <span className="text-lg md:text-2xl font-medium text-[#151515] group-hover:text-[#FA9CC6] cursor-pointer transition-colors duration-500 tracking-tight">
                                    {skill.name}
                                </span>
                            </motion.div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
}
