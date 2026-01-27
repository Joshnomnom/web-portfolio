'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const sections = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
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
        window.dispatchEvent(new CustomEvent('portfolio-scroll-to', {
            detail: { sectionId: id }
        }));
    };


    const getRadialPosition = (index: number, total: number) => {
        if (!isHovered) return { x: 0, y: 0 };

        const radius = 35; // Even closer - very tight focal bloom
        const startAngle = Math.PI; // 180 degrees (straight left)
        const spreadAngle = Math.PI / 1.5; // Tighter arc

        // Offset angle based on index
        const angle = startAngle + (index - (total - 1) / 2) * (spreadAngle / total);

        return {
            x: Math.cos(angle) * radius,
            y: -Math.sin(angle) * (radius * 2.2) // Inverted Y (Home on top) and stretched for legibility
        };
    };

    return (
        <div
            className="fixed right-0 top-1/2 -translate-y-1/2 z-[100] flex items-center justify-end group transition-all duration-500 mix-blend-difference"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{ width: isHovered ? '200px' : '80px', height: '200px' }}
        >
            {/* The Central Hub Dot */}
            <motion.div
                className="w-5 h-5 bg-white rounded-full cursor-pointer z-20 shadow-2xl mr-10 flex items-center justify-center border border-white/30"
                animate={isHovered ? { scale: 0.65 } : { scale: [1, 1.15, 1] }}
                transition={isHovered ? { duration: 0.3 } : { duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            >
                {!isHovered && (
                    <motion.div
                        className="absolute inset-0 rounded-full bg-white/40 -z-10"
                        animate={{ scale: [1, 3], opacity: [0.5, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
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
                        className={`absolute text-[16px] tracking-[0.3em] font-bold transition-all duration-300 z-30 whitespace-nowrap py-2 px-4 right-[58px] ${activeSection === section.id
                            ? 'text-white scale-110'
                            : 'text-white/60 hover:text-white'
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
                            delay: isHovered ? index * 0.03 : 0
                        }}
                    >
                        {section.label.toUpperCase()}
                    </motion.button>
                );
            })}
        </div>
    );
}
