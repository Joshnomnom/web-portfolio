'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const sections = [
    { id: 'hero', label: 'START' },
    { id: 'panels', label: 'SELECT' },
];

export default function Navigation() {
    const [activeSection, setActiveSection] = useState('hero');
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY;
            const windowHeight = window.innerHeight;
            const index = Math.round(scrollPosition / windowHeight);

            if (index >= 0 && index < sections.length) {
                setActiveSection(sections[index].id);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };


    const getRadialPosition = (index: number, total: number) => {
        if (!isHovered) return { x: 0, y: 0 };

        const radius = 40;
        const startAngle = Math.PI;
        const spreadAngle = Math.PI / 1.5;

        const angle = startAngle + (index - (total - 1) / 2) * (spreadAngle / total);

        return {
            x: Math.cos(angle) * radius,
            y: -Math.sin(angle) * (radius * 2.5)
        };
    };

    return (
        <div
            className="fixed right-0 top-1/2 -translate-y-1/2 z-[100] flex items-center justify-end group transition-all duration-500"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{ width: isHovered ? '200px' : '80px', height: '200px' }}
        >
            {/* The Central Hub Dot */}
            <motion.div
                className="w-6 h-6 bg-[#f2cc0f] cursor-pointer z-20 shadow-[0_0_20px_rgba(242,204,15,0.5)] mr-10 flex items-center justify-center skew-x-[-12deg]"
                animate={isHovered ? { scale: 0.8 } : { scale: [1, 1.2, 1] }}
                transition={isHovered ? { duration: 0.3 } : { duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
                {!isHovered && (
                    <motion.div
                        className="absolute inset-0 bg-[#f2cc0f]/40 -z-10"
                        animate={{ scale: [1, 2.5], opacity: [0.5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    />
                )}
            </motion.div>

            {/* Radial Menu Items */}
            {sections.map((section, index) => {
                const pos = getRadialPosition(index, sections.length);
                return (
                    <motion.button
                        key={section.id}
                        onClick={(e) => {
                            e.preventDefault();
                            scrollToSection(section.id);
                        }}
                        className={`absolute text-[#f2cc0f] text-lg tracking-widest font-black transition-all duration-300 z-30 whitespace-nowrap py-2 px-4 right-[60px] game-ui-text black-stroke ${activeSection === section.id
                            ? 'scale-110 opacity-100'
                            : 'opacity-60 hover:opacity-100'
                            }`}
                        initial={{ x: 0, y: 0, opacity: 0, scale: 0.3 }}
                        animate={isHovered ? {
                            x: pos.x,
                            y: pos.y,
                            opacity: 1,
                            scale: 1
                        } : {
                            x: 0,
                            y: 0,
                            opacity: 0,
                            scale: 0.3
                        }}
                        transition={{
                            duration: 0.4,
                            ease: [0.33, 1, 0.68, 1],
                            delay: isHovered ? index * 0.05 : 0
                        }}
                    >
                        {section.label}
                    </motion.button>
                );
            })}
        </div>
    );
}
