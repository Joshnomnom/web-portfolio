'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
    {
        name: "Beluga",
        description: "Beluga is a social media application built with React Native and Firebase, allowing users to create profiles, share posts with images, follow friends, like and comment on posts.",
        stack: ["React Native", "Expo", "Firebase", "React Navigation"],
        link: "https://github.com/Joshnomnom/e.g.-Beluga-.git",
        color: "bg-blue-50" // Just a subtle variation
    },
    {
        name: "InternShip",
        description: "Create mock up mobile application form company website.",
        stack: ["React Native", "Expo", "Firebase", "React Navigation", "Expo Image Picker"],
        link: null, // No link provided in input
        color: "bg-orange-50"
    }
];

export default function Projects() {
    return (
        <section id="projects" className="py-20 bg-coffee-50">
            <div className="container mx-auto px-6">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="text-coffee-400 font-medium tracking-wider uppercase text-sm">Portfolio</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-coffee-900 mt-2 mb-4">Featured Projects</h2>
                    <div className="h-1 w-20 bg-coffee-300 mx-auto rounded-full" />
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-coffee-100 group"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.5 }}
                            whileHover={{ y: -10 }}
                        >
                            <div className="p-8 h-full flex flex-col">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-2xl font-bold text-coffee-900 group-hover:text-coffee-500 transition-colors">{project.name}</h3>
                                    {project.link && (
                                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-coffee-300 hover:text-coffee-500">
                                            <Github size={24} />
                                        </a>
                                    )}
                                </div>

                                <p className="text-coffee-700 mb-6 flex-grow leading-relaxed">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.stack.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-3 py-1 bg-coffee-50 text-coffee-800 text-sm font-medium rounded-lg border border-coffee-100"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
