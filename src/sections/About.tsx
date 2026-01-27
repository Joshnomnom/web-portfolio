'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Code2, User } from 'lucide-react';

const skills = [
    { name: "React Native", url: "https://reactnative.dev" },
    { name: "React", url: "https://react.dev" },
    { name: "Firebase", url: "https://firebase.google.com" },
    { name: "MongoDB", url: "https://www.mongodb.com" },
    { name: "TypeScript", url: "https://www.typescriptlang.org" },
    { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" }
];

export default function About() {
    return (
        <section id="about" className="min-h-screen flex flex-col justify-center py-20 bg-white snap-start">
            <div className="container mx-auto px-6">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-coffee-900 mb-4">About Me</h2>
                    <div className="h-1 w-20 bg-coffee-300 mx-auto rounded-full" />
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-start">
                    {/* Bio & Education */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="mb-8">
                            <div className="flex items-center gap-3 mb-4">
                                <User className="text-coffee-400" />
                                <h3 className="text-xl font-bold text-coffee-800">Who I Am</h3>
                            </div>
                            <p className="text-coffee-800 leading-relaxed text-lg">
                                I am a junior mobile developer who is passionate about building mobile applications. I thrive on turning complex problems into simple, beautiful, and intuitive designs.
                            </p>
                        </div>

                        <div className="bg-coffee-50 p-6 rounded-2xl border border-coffee-200">
                            <div className="flex items-center gap-3 mb-4">
                                <GraduationCap className="text-coffee-400" />
                                <h3 className="text-xl font-bold text-coffee-800">Education</h3>
                            </div>
                            <h4 className="font-semibold text-coffee-900">Kasetsart University</h4>
                            <p className="text-coffee-600 mb-2">Chalermphrakiat Sakon Nakhon Province Campus</p>
                            <div className="flex justify-between items-center mt-4 pt-4 border-t border-coffee-200">
                                <span className="font-medium text-coffee-800">B.S. Computer Science</span>
                                <span className="px-3 py-1 bg-coffee-200/50 text-coffee-900 rounded-full text-sm font-semibold">GPA 3.49</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Skills */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <Code2 className="text-coffee-400" />
                            <h3 className="text-xl font-bold text-coffee-800">Technical Skills</h3>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            {skills.map((skill, index) => (
                                <motion.a
                                    key={skill.name}
                                    href={skill.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-zinc-50 border border-coffee-100 p-4 rounded-xl text-center hover:bg-white hover:shadow-md hover:border-coffee-300 transition-all cursor-pointer block"
                                    whileHover={{ y: -5 }}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <span className="font-medium text-coffee-800">{skill.name}</span>
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
