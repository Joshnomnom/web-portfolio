import About from '@/components/About';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import ProjectsList from '@/components/ProjectsList';
import Services from '@/components/Services';

export default function Home() {
    return (
        <>
            <Hero />
            <Marquee />
            <ProjectsList />
            <Services />
            <About />
        </>
    );
}
