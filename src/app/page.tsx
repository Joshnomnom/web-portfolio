import Header from '@/components/Header';
import Hero from '@/sections/Hero';
import About from '@/sections/About';
import Projects from '@/sections/Projects';
import Contact from '@/sections/Contact';

export default function Home() {
    return (
        <main className="h-screen bg-background text-foreground selection:bg-coffee-200 selection:text-coffee-900 overflow-y-scroll snap-y snap-mandatory">
            <Header />
            <Hero />
            <About />
            <Projects />
            <Contact />
        </main>
    );
}
